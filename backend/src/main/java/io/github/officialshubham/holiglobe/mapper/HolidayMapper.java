package io.github.officialshubham.holiglobe.mapper;

import io.github.officialshubham.holiglobe.dto.response.HolidayResponse;
import io.github.officialshubham.holiglobe.entity.Holiday;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.stream.Collectors;

@Component
public class HolidayMapper {
    public HolidayResponse toResponse(Holiday holiday) {
        return HolidayResponse.builder()
                .id(holiday.getId())
                .countryCode(holiday.getCountryCode())
                .date(holiday.getDate())
                .name(holiday.getName())
                .localName((holiday.getLocalName()))
                .year(holiday.getYear())
                .global(holiday.getGlobal())
                .build();
    }

    public List<HolidayResponse> toResponseList(List<Holiday> holidays) {
        return holidays.stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }


}
