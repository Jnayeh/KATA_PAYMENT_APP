package com.keyrus.payment.domain.enums;

public enum PaymentOption {
  THREE_INSTALLMENTS(3), FOUR_INSTALLMENTS(4), BANK_TRANSFER(1), ONE_TIME_PAYMENT(1);
  public final int installments;

  private PaymentOption(int intstallmentsNumber) {
    this.installments = intstallmentsNumber;
  }
}
