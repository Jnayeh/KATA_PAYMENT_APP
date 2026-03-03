package com.keyrus.payment.feature.feescalculation;

import lombok.AccessLevel;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.math.RoundingMode;

@NoArgsConstructor(access = AccessLevel.PRIVATE)
public class FeesCalculations {
  public static BigDecimal calculateAmountByInstallment(BigDecimal totalFees, int installments) {
    return totalFees.divide(BigDecimal.valueOf(installments), 3, RoundingMode.HALF_UP);
  }

  public static BigDecimal calculateTotalWithFees(BigDecimal amount, BigDecimal feePercentage) {
    BigDecimal fee = amount.multiply(feePercentage)
        .divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP);
    return amount.add(fee);
  }
}
