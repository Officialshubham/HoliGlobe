package io.github.officialshubham.holiglobe.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class HolidayResponse {
    private Long id;
    private String countryCode;
    private LocalDate date;
    private String name;
    private String localName;
    private Integer year;
    private Boolean global;
}
