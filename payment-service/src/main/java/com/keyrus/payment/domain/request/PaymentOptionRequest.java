package com.keyrus.payment.domain.request;

import com.keyrus.payment.domain.enums.PaymentOption;
import lombok.Data;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;

@Data
public class PaymentOptionRequest {
    @NotNull(message = "Order ID is required")
    private Long orderId;
    
    @NotNull(message = "Payment method is required")
    private PaymentOption paymentMethod;
}