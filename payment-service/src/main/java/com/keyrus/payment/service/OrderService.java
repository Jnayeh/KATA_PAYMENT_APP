package com.keyrus.payment.service;

import com.keyrus.payment.domain.dto.OrderDTO;
import com.keyrus.payment.domain.entities.Order;
import com.keyrus.payment.domain.entities.PaymentSchedule;
import com.keyrus.payment.domain.enums.OrderStatus;
import com.keyrus.payment.domain.enums.PaymentOption;
import com.keyrus.payment.domain.enums.PaymentStatus;
import com.keyrus.payment.domain.mapper.OrderMapper;
import com.keyrus.payment.domain.mapper.PaymentScheduleMapper;
import com.keyrus.payment.domain.request.OrderRequest;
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
public class OrderService {
    
    private final OrderRepository orderRepository;
    private final OrderMapper orderMapper;
    
    @Value("${payment.installment.max}")
    private BigDecimal installmentThreshold;

    @Value("${payment.fee.percentages.three.installments}")
    private BigDecimal threeInstallmentsPercentageFee;
    @Value("${payment.fee.percentages.four.installments}")
    private BigDecimal fourInstallmentsPercentageFee;
    
    @Value("${payment.fee.bank.transfer}")
    private BigDecimal bankTransferFee;
    
    public Mono<OrderDTO> createOrder(OrderRequest request) {
        Order order = Order.builder()
            .customerName(request.customerName())
            .customerEmail(request.customerEmail())
            .totalAmount(request.totalAmount())
            .status(OrderStatus.PENDING)
            .createdAt(LocalDateTime.now())
            .build();
        
        return orderRepository.save(order).map(orderMapper::toDto);
    }
}