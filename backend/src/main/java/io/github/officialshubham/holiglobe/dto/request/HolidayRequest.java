package io.github.officialshubham.holiglobe.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class HolidayRequest {

    @NotBlank(message = "Country code is required")
    @Size(min = 2, max = 3)
    private String countryCode;

    @NotNull(message = "Year is required")
    @Min(value = 2000, message = "Year must be 2000 or later")
    @Max(value = 2100, message = "Year must be before 2100")
    private Integer year;
}