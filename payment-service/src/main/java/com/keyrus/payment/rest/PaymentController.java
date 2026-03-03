package com.keyrus.payment.rest;

import com.keyrus.payment.domain.dto.PaymentScheduleDTO;
import com.keyrus.payment.domain.request.PaymentOptionRequest;
import com.keyrus.payment.domain.response.PaymentScheduleResponse;
import com.keyrus.payment.service.PaymentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@CrossOrigin("*")
@RequestMapping("/api/payments")
@RequiredArgsConstructor
public class PaymentController {
    
    private final PaymentService paymentService;
    
    @PostMapping("/process")
    public Mono<PaymentScheduleResponse> processPayment(@Valid @RequestBody PaymentOptionRequest request) {
        return paymentService.processPayment(request);
    }
    
    @GetMapping("/orders/{orderId}/schedules")
    public Flux<PaymentScheduleDTO> getPaymentSchedules(@PathVariable Long orderId) {
        return paymentService.getPaymentSchedules(orderId);
    }
    
    @PutMapping("/schedules/{scheduleId}/pay")
    public Mono<PaymentScheduleDTO> markAsPaid(@PathVariable Long scheduleId) {
        return paymentService.markAsPaid(scheduleId);
    }
}