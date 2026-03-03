package com.keyrus.payment.repository;

import com.keyrus.payment.domain.entities.PaymentSchedule;
import org.springframework.data.repository.reactive.ReactiveCrudRepository;
import org.springframework.stereotype.Repository;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Repository
public interface PaymentScheduleRepository extends ReactiveCrudRepository<PaymentSchedule, Long> {
    Flux<PaymentSchedule> findByOrderId(Long orderId);
    Mono<PaymentSchedule> findByOrderIdAndInstallmentNumber(Long orderId, Integer installmentNumber);
}