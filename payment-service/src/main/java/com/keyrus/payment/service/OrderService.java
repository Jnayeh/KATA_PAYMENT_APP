package com.keyrus.payment.service;

import com.keyrus.payment.domain.dto.OrderDTO;
import com.keyrus.payment.domain.entities.Order;
import com.keyrus.payment.domain.enums.OrderStatus;
import com.keyrus.payment.domain.mapper.OrderMapper;
import com.keyrus.payment.domain.request.OrderRequest;
import com.keyrus.payment.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class OrderService {
    
    private final OrderRepository orderRepository;
    private final OrderMapper orderMapper;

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
    public Flux<OrderDTO> getOrders() {
        return orderRepository.findAll().map(orderMapper::toDto);
    }
}