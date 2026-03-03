package com.keyrus.payment.feature.feescalculation;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.*;

/**
 * INSTRUCTIONS:
 * WHEN TESTING, CALCULATE THE FEES MENTALLY OR ON A CALCULATOR
 */
class FeesCalculationsTest {

  @Test
  @DisplayName("Should calculate installment amount correctly with HALF_UP rounding to 3 decimals")
  void calculateAmountByInstallment_ShouldCalculateCorrectly() {
    BigDecimal totalFees = new BigDecimal("100.00");
    int installments = 3;

    BigDecimal result = FeesCalculations.calculateAmountByInstallment(totalFees, installments);
    BigDecimal expected = new BigDecimal("33.333");
    assertEquals(expected, result);
    assertEquals(3, result.scale());
  }

  @Test
  @DisplayName("Should handle zero total fees correctly")
  void calculateAmountByInstallment_WithZeroTotalFees_ShouldReturnZero() {
    BigDecimal totalFees = BigDecimal.ZERO;
    int installments = 5;

    BigDecimal result = FeesCalculations.calculateAmountByInstallment(totalFees, installments);
    assertEquals(BigDecimal.ZERO.setScale(3), result);
    assertEquals(0, result.compareTo(BigDecimal.ZERO));
  }

  @Test
  @DisplayName("Should handle single installment correctly")
  void calculateAmountByInstallment_WithOneInstallment_ShouldReturnSameAmount() {
    BigDecimal totalFees = new BigDecimal("99.99");
    int installments = 1;

    BigDecimal result = FeesCalculations.calculateAmountByInstallment(totalFees, installments);
    assertEquals(new BigDecimal("99.990"), result);
    assertEquals(totalFees.setScale(3), result);
  }

  @Test
  @DisplayName("Should throw ArithmeticException when installments is zero")
  void calculateAmountByInstallment_WithZeroInstallments_ShouldThrowException() {
    BigDecimal totalFees = new BigDecimal("100.00");
    int installments = 0;

    assertThrows(ArithmeticException.class,
        () -> FeesCalculations.calculateAmountByInstallment(totalFees, installments));
  }

  @ParameterizedTest
  @CsvSource({
      "100.00, 10.00, 110.00",
      "50.50, 5.5, 53.28",
      "0.00, 15.00, 0.00",
      "1000.00, 0.00, 1000.00",
      "123.45, 7.25, 132.40",
      "0.01, 100.00, 0.02"
  })
  @DisplayName("Should calculate total with fees correctly for various inputs")
  void calculateTotalWithFees_ShouldCalculateCorrectly(BigDecimal amount, BigDecimal feePercentage, BigDecimal expected) {
    BigDecimal result = FeesCalculations.calculateTotalWithFees(amount, feePercentage);

    assertEquals(expected, result);
    assertEquals(2, result.scale(), "Result should have scale of 2");
  }

  @Test
  @DisplayName("Should handle negative amounts correctly")
  void calculateTotalWithFees_WithNegativeAmount_ShouldCalculateCorrectly() {
    BigDecimal amount = new BigDecimal("-100.00");
    BigDecimal feePercentage = new BigDecimal("10.00");

    BigDecimal result = FeesCalculations.calculateTotalWithFees(amount, feePercentage);
    BigDecimal expected = new BigDecimal("-110.00");
    assertEquals(expected, result);
  }

  @Test
  @DisplayName("Should handle negative fee percentages correctly")
  void calculateTotalWithFees_WithNegativeFeePercentage_ShouldCalculateCorrectly() {
    BigDecimal amount = new BigDecimal("100.00");
    BigDecimal feePercentage = new BigDecimal("-10.00");

    BigDecimal result = FeesCalculations.calculateTotalWithFees(amount, feePercentage);
    BigDecimal expected = new BigDecimal("90.00");
    assertEquals(expected, result);
  }

  @Test
  @DisplayName("Should maintain precision with many decimal places")
  void calculateTotalWithFees_WithHighPrecision_ShouldMaintainAccuracy() {
    BigDecimal amount = new BigDecimal("123.456");
    BigDecimal feePercentage = new BigDecimal("7.892");

    BigDecimal result = FeesCalculations.calculateTotalWithFees(amount, feePercentage);

    BigDecimal expected = new BigDecimal("133.196");
    assertEquals(expected, result);
    assertEquals(3, result.scale());
  }

  @Test
  @DisplayName("Should throw NullPointerException when amount is null")
  void calculateTotalWithFees_WithNullAmount_ShouldThrowException() {
    
    BigDecimal feePercentage = new BigDecimal("10.00");

    assertThrows(NullPointerException.class,
        () -> FeesCalculations.calculateTotalWithFees(null, feePercentage));
  }

  @Test
  @DisplayName("Should throw NullPointerException when feePercentage is null")
  void calculateTotalWithFees_WithNullFeePercentage_ShouldThrowException() {
    BigDecimal amount = new BigDecimal("100.00");

    assertThrows(NullPointerException.class,
        () -> FeesCalculations.calculateTotalWithFees(amount, null));
  }
}