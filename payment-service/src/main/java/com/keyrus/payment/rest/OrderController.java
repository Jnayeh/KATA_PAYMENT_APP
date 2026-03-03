package com.keyrus.payment.rest;

import com.keyrus.payment.domain.dto.OrderDTO;
import com.keyrus.payment.domain.request.OrderRequest;
import com.keyrus.payment.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@CrossOrigin("*")
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {
    
    private final OrderService orderService;

    @PostMapping()
    @ResponseStatus(HttpStatus.CREATED)
    public Mono<OrderDTO> createOrder(@Valid @RequestBody OrderRequest request) {
        return orderService.createOrder(request);
    }
    @GetMapping()
    public Flux<OrderDTO> getOrders() {
        return orderService.getOrders();
    }
}