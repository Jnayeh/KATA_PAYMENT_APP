package com.keyrus.payment.domain.dto;

import com.keyrus.payment.domain.enums.PaymentOption;
import com.keyrus.payment.domain.enums.PaymentStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PaymentScheduleDTO {
    @Id
    private Long id;
    private Long orderId;
    private Integer installmentNumber;
    private LocalDate dueDate;
    private BigDecimal amount;
    private BigDecimal feeAmount;
    private PaymentStatus status;
    private PaymentOption paymentOption;
    private LocalDateTime createdAt;
    private LocalDateTime paidAt;
}