package com.keyrus.payment.domain.mapper;


import com.keyrus.payment.domain.dto.OrderDTO;
import com.keyrus.payment.domain.entities.Order;
import org.mapstruct.*;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface OrderMapper {

    Order toEntity(OrderDTO orderDTO);

    OrderDTO toDto(Order order);

}
