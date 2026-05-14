package io.github.officialshubham.holiglobe.mapper;

import io.github.officialshubham.holiglobe.dto.response.CountryResponse;
import io.github.officialshubham.holiglobe.entity.Country;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.stream.Collectors;

@Component
public class CountryMapper {
    public CountryResponse toResponse(Country country) {
        return CountryResponse.builder()
                .countryCode(country.getCountryCode())
                .name(country.getName())
                .build();
    }

    public List<CountryResponse> toResponseList(List<Country> countries) {
        return countries.stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }
}
