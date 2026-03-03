package com.keyrus.payment.domain.response;

import com.keyrus.payment.domain.dto.PaymentScheduleDTO;
import com.keyrus.payment.domain.entities.PaymentSchedule;
import lombok.Builder;
import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
public class PaymentScheduleResponse {
    private Long orderId;
    private BigDecimal totalAmount;
    private BigDecimal totalWithFees;
    private BigDecimal feeAmount;
    private Integer installments;
    private List<PaymentScheduleDTO> paymentSchedules;
    private String message;
}