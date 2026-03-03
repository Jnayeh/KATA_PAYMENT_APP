package com.keyrus.payment.domain.mapper;


import com.keyrus.payment.domain.dto.PaymentScheduleDTO;
import com.keyrus.payment.domain.entities.PaymentSchedule;
import org.mapstruct.*;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface PaymentScheduleMapper {

    PaymentSchedule toEntity(PaymentScheduleDTO orderDTO);

    PaymentScheduleDTO toDto(PaymentSchedule order);

    @AfterMapping
    default void setFields(PaymentSchedule entity, @MappingTarget PaymentScheduleDTO dto) {
        //For future changes

    }
}
