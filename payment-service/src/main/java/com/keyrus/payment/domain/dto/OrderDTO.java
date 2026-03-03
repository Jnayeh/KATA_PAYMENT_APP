package com.keyrus.payment.domain.dto;

import com.keyrus.payment.domain.enums.OrderStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record OrderDTO (
    Long id,
    String customerName,
    String customerEmail,
    BigDecimal totalAmount,
    OrderStatus status,
    LocalDateTime createdAt,
    LocalDateTime updatedAt) {
}