package com.keyrus.payment.domain.mapper;


import com.keyrus.payment.domain.dto.PaymentScheduleDTO;
import com.keyrus.payment.domain.entities.PaymentSchedule;
import org.mapstruct.*;

@Mapper(componentModel = "spring")
public interface PaymentScheduleMapper {

    PaymentSchedule toEntity(PaymentScheduleDTO dto);

    PaymentScheduleDTO toDto(PaymentSchedule entity);

    @AfterMapping
    default void setFields(PaymentSchedule entity, @MappingTarget PaymentScheduleDTO dto) {
        //For future changes
    }
}
