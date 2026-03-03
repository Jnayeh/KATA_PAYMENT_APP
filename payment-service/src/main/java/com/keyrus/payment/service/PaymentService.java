package com.keyrus.payment.service;

import com.keyrus.payment.domain.dto.PaymentScheduleDTO;
import com.keyrus.payment.domain.entities.Order;
import com.keyrus.payment.domain.entities.PaymentSchedule;
import com.keyrus.payment.domain.enums.OrderStatus;
import com.keyrus.payment.domain.enums.PaymentOption;
import com.keyrus.payment.domain.enums.PaymentStatus;
import com.keyrus.payment.domain.mapper.PaymentScheduleMapper;
import com.keyrus.payment.domain.request.PaymentOptionRequest;
import com.keyrus.payment.domain.response.PaymentScheduleResponse;
import com.keyrus.payment.repository.OrderRepository;
import com.keyrus.payment.repository.PaymentScheduleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import static com.keyrus.payment.feature.feescalculation.FeesCalculations.calculateAmountByInstallment;
import static com.keyrus.payment.feature.feescalculation.FeesCalculations.calculateTotalWithFees;

@Service
@RequiredArgsConstructor
public class PaymentService {
    
    private final OrderRepository orderRepository;
    private final PaymentScheduleRepository paymentScheduleRepository;

    private PaymentScheduleMapper scheduleMapper;

    @Autowired
    public void setScheduleMapper(@Qualifier("paymentScheduleMapperImpl") PaymentScheduleMapper scheduleMapper) {
        this.scheduleMapper = scheduleMapper;
    }

    @Value("${payment.installment.max}")
    private BigDecimal installmentThreshold;

    @Value("${payment.fee.percentages.three.installments}")
    private BigDecimal threeInstallmentsPercentageFee;
    @Value("${payment.fee.percentages.four.installments}")
    private BigDecimal fourInstallmentsPercentageFee;
    
    @Value("${payment.fee.bank.transfer}")
    private BigDecimal bankTransferFee;

    public Mono<PaymentScheduleResponse> processPayment(PaymentOptionRequest request) {

        return orderRepository.findById(request.getOrderId())
            .switchIfEmpty(Mono.error(new RuntimeException("Order not found")))
            .flatMap(order -> {
                if (OrderStatus.PAID.equals(order.getStatus())) {
                    return Mono.error(new RuntimeException(String.format("This order is already paid")));
                }
                return switch (request.getPaymentMethod()) {
                    case BANK_TRANSFER -> processBankTransfer(order);
                    case THREE_INSTALLMENTS ->
                        processInstallmentPayment(order, threeInstallmentsPercentageFee, request.getPaymentMethod());
                    case FOUR_INSTALLMENTS ->
                        processInstallmentPayment(order, fourInstallmentsPercentageFee, request.getPaymentMethod());
                    default ->
                        Mono.error(new RuntimeException(String.format("Payment option { %s } is unavailable.", request.getPaymentMethod())));
                };
            });
    }
    
    private Mono<PaymentScheduleResponse> processInstallmentPayment(Order order, BigDecimal feePercentage, PaymentOption option) {
        if (order.getTotalAmount().compareTo(installmentThreshold) < 0) {
            return Mono.error(new RuntimeException(
                String.format("Order amount must be at least €%s for installment payments", installmentThreshold)
            ));
        }
        int installments = option.installments;
        BigDecimal totalWithFees = calculateTotalWithFees(order.getTotalAmount(), feePercentage);
        BigDecimal installmentAmount = calculateAmountByInstallment(totalWithFees, installments);
        BigDecimal totalFees = totalWithFees.subtract(order.getTotalAmount());
        BigDecimal feesByInstallment = calculateAmountByInstallment(totalFees, installments);
        
        List<PaymentSchedule> schedules = new ArrayList<>();
        LocalDate dueDate = LocalDate.now();
        
        for (int i = 1; i <= installments; i++) {
            dueDate = dueDate.plusMonths(1);
            schedules.add(PaymentSchedule.builder()
                .orderId(order.getId())
                .installmentNumber(i)
                .dueDate(dueDate)
                .amount(installmentAmount)
                .feeAmount(feesByInstallment)
                .status(PaymentStatus.PENDING)
                .paymentOption(option)
                .createdAt(LocalDateTime.now())
                .build());
        }
        
        return Flux.fromIterable(schedules)
            .flatMap(paymentScheduleRepository::save)
            .collectList()
            .map(savedSchedules -> PaymentScheduleResponse.builder()
                .orderId(order.getId())
                .totalAmount(order.getTotalAmount())
                .totalWithFees(totalWithFees)
                .feeAmount(totalFees)
                .installments(installments)
                .paymentSchedules(savedSchedules.stream().map(scheduleMapper::toDto).toList())
                .message("Payment schedule created successfully")
                .build());
    }

    private Mono<PaymentScheduleResponse> processBankTransfer(Order order) {
        if (order.getTotalAmount().compareTo(installmentThreshold) > 0) {
            return Mono.error(new RuntimeException(
                String.format("The payment must be on multiple installment payments for orders over €%s", installmentThreshold)
            ));
        }
        BigDecimal totalWithFee = order.getTotalAmount().add(bankTransferFee);
        
        PaymentSchedule schedule = PaymentSchedule.builder()
            .orderId(order.getId())
            .installmentNumber(1)
            .dueDate(LocalDate.now().plusDays(5))
            .amount(totalWithFee)
            .feeAmount(bankTransferFee)
            .status(PaymentStatus.PENDING)
            .paymentOption(PaymentOption.BANK_TRANSFER)
            .bankAccount("SENSITIVE DATA")
            .createdAt(LocalDateTime.now())
            .build();
        
        return paymentScheduleRepository.save(schedule)
            .map(savedSchedule -> PaymentScheduleResponse.builder()
                .orderId(order.getId())
                .totalAmount(order.getTotalAmount())
                .totalWithFees(totalWithFee)
                .feeAmount(bankTransferFee)
                .installments(1)
                .paymentSchedules(List.of(scheduleMapper.toDto(savedSchedule)))
                .message("Bank transfer payment scheduled")
                .build());
    }
    
    public Flux<PaymentScheduleDTO> getPaymentSchedules(Long orderId) {
        return paymentScheduleRepository.findByOrderId(orderId).map(scheduleMapper::toDto);
    }
    
    public Mono<PaymentScheduleDTO> markAsPaid(Long scheduleId) {
        return paymentScheduleRepository.findById(scheduleId)
            .switchIfEmpty(Mono.error(new RuntimeException("Payment schedule not found")))
            .flatMap(schedule -> {
                if (PaymentStatus.PAID.equals(schedule.getStatus())) {
                    return Mono.error(new RuntimeException(String.format("This payment is paid")));
                }
                schedule.setStatus(PaymentStatus.PAID);
                schedule.setPaidAt(LocalDateTime.now());
                return paymentScheduleRepository.save(schedule).map(scheduleMapper::toDto);
            }).flatMap(this::updateOrderIfAllPaymentsArePaid);
    }

    private Mono<PaymentScheduleDTO> updateOrderIfAllPaymentsArePaid(PaymentScheduleDTO justPaid) {
        return paymentScheduleRepository.findByOrderId(justPaid.getOrderId()).collectList()
            .flatMap(payments -> {
                if (payments.stream().allMatch(p -> PaymentStatus.PAID.equals(p.getStatus()))) {
                    return orderRepository.findById(justPaid.getOrderId())
                        .flatMap(order -> {
                            order.setStatus(OrderStatus.PAID);
                            return orderRepository.save(order);
                        })
                        .thenReturn(justPaid);

                } else if (PaymentStatus.PAID.equals(justPaid.getStatus())) {
                    return orderRepository.findById(justPaid.getOrderId())
                        .flatMap(order -> {
                            order.setStatus(OrderStatus.PARTIAL);
                            return orderRepository.save(order);
                        })
                        .thenReturn(justPaid);
                }
                return Mono.just(justPaid);
            });
    }


}