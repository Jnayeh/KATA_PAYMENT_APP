package com.keyrus.payment.domain.request;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;

public record OrderRequest (
    @NotBlank(message = "Customer name is required")
    String customerName,
    
    @Email(message = "Invalid email format")
    @NotBlank(message = "Email is required")
    String customerEmail,
    
    @NotNull(message = "Total amount is required")
    @DecimalMin(value = "0.01", message = "Amount must be greater than 0")
    BigDecimal totalAmount) {
}