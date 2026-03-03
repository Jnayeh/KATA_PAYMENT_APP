package com.keyrus.payment.service;

import com.keyrus.payment.domain.dto.PaymentScheduleDTO;
import com.keyrus.payment.domain.entities.Order;
import com.keyrus.payment.domain.entities.PaymentSchedule;
import com.keyrus.payment.domain.enums.PaymentOption;
import com.keyrus.payment.domain.enums.PaymentStatus;
import com.keyrus.payment.domain.mapper.PaymentScheduleMapper;
import com.keyrus.payment.domain.request.PaymentOptionRequest;
import com.keyrus.payment.domain.response.PaymentScheduleResponse;
import com.keyrus.payment.repository.OrderRepository;
import com.keyrus.payment.repository.PaymentScheduleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PaymentService {
    
    private final OrderRepository orderRepository;
    private final PaymentScheduleRepository paymentScheduleRepository;
    private final PaymentScheduleMapper scheduleMapper;
    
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
                if (order.getTotalAmount().compareTo(installmentThreshold) > 0) {
                    return Mono.error(new RuntimeException(
                        String.format("The payment must be on multiple installment payments for orders over €%s", installmentThreshold)
                    ));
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
        int installments = option.value;
        BigDecimal totalWithFees = calculateTotalWithFees(order.getTotalAmount(), feePercentage);
        BigDecimal installmentAmount = totalWithFees.divide(BigDecimal.valueOf(installments), 3, RoundingMode.HALF_UP);
        BigDecimal feeAmount = totalWithFees.subtract(order.getTotalAmount());
        
        List<PaymentSchedule> schedules = new ArrayList<>();
        LocalDate dueDate = LocalDate.now();
        
        for (int i = 1; i <= installments; i++) {
            dueDate = dueDate.plusMonths(1);
            schedules.add(PaymentSchedule.builder()
                .orderId(order.getId())
                .installmentNumber(i)
                .dueDate(dueDate)
                .amount(installmentAmount)
                .feeAmount(installments == 1 ? feeAmount : BigDecimal.ZERO)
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
                .feeAmount(feeAmount)
                .installments(installments)
                .paymentSchedules(savedSchedules.stream().map(scheduleMapper::toDto).toList())
                .message("Payment schedule created successfully")
                .build());
    }
    
    private Mono<PaymentScheduleResponse> processBankTransfer(Order order) {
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
    
    private BigDecimal calculateTotalWithFees(BigDecimal amount, BigDecimal feePercentage) {
        BigDecimal fee = amount.multiply(feePercentage)
            .divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP);
        return amount.add(fee);
    }
    
    public Flux<PaymentScheduleDTO> getPaymentSchedules(Long orderId) {
        return paymentScheduleRepository.findByOrderId(orderId).map(scheduleMapper::toDto);
    }
    
    public Mono<PaymentScheduleDTO> markAsPaid(Long scheduleId) {
        return paymentScheduleRepository.findById(scheduleId)
            .switchIfEmpty(Mono.error(new RuntimeException("Payment schedule not found")))
            .flatMap(schedule -> {
                schedule.setStatus(PaymentStatus.PAID);
                schedule.setPaidAt(LocalDateTime.now());
                return paymentScheduleRepository.save(schedule).map(scheduleMapper::toDto);
            });
    }
}