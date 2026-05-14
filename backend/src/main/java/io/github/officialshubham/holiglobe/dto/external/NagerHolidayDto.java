package io.github.officialshubham.holiglobe.dto.external;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import java.util.List;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)   // ignores any unexpected fields
public class NagerHolidayDto {

    private String date;
    private String localName;
    private String name;
    private String countryCode;
    private Boolean global;

    // US and some countries return these extra fields
    private Boolean fixed;
    private Boolean launchYear;

    @JsonProperty("types")
    private List<String> types;              // e.g. ["Public", "Bank"]

    @JsonProperty("counties")
    private List<String> counties;           // US state codes e.g. ["US-CA", "US-NY"]
}

