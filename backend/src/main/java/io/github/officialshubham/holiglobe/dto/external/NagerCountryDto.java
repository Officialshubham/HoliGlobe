package io.github.officialshubham.holiglobe.dto.external;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class NagerCountryDto {
    private String countryCode;
    private String name;
}