package com.keyrus.payment.domain.entities;

import com.keyrus.payment.domain.enums.PaymentOption;
import com.keyrus.payment.domain.enums.PaymentStatus;
import lombok.Data;
import lombok.Builder;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table("payment_schedules")
public class PaymentSchedule {
    @Id
    private Long id;
    private Long orderId;
    private Integer installmentNumber;
    private LocalDate dueDate;
    private BigDecimal amount;
    private BigDecimal feeAmount;
    private PaymentStatus status;
    private PaymentOption paymentOption;
    private String bankAccount;
    private LocalDateTime createdAt;
    private LocalDateTime paidAt;
}