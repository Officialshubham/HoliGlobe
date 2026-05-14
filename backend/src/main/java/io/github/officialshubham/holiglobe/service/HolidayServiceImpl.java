package io.github.officialshubham.holiglobe.service;

import io.github.officialshubham.holiglobe.dto.external.NagerHolidayDto;
import io.github.officialshubham.holiglobe.entity.Holiday;
import io.github.officialshubham.holiglobe.exception.ExternalApiException;
import io.github.officialshubham.holiglobe.repository.HolidayRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class HolidayServiceImpl implements HolidayService {

    private final HolidayRepository holidayRepository;
    private final RestTemplate restTemplate;

    @Value("${nager.api.base-url}")
    private String nagerBaseUrl;

    @Override
    public List<Holiday> getHolidays(String countryCode, Integer year) {
        String code = countryCode.toUpperCase();
        if (holidayRepository.existsByCountryCodeAndYear(code, year)) {
            log.debug("Returning cached holidays for {} {}", code, year);
            return holidayRepository.findHolidaysSorted(code, year);
        }
        log.info("No cached holidays for {} {} — fetching from API", code, year);
        return syncHolidaysFromApi(code, year);
    }

    @Override
    public List<Holiday> syncHolidaysFromApi(String countryCode, Integer year) {
        try {
            String url = nagerBaseUrl + "/PublicHolidays/" + year + "/" + countryCode;
            log.info("Calling Nager API: {}", url);

            NagerHolidayDto[] response = restTemplate.getForObject(url, NagerHolidayDto[].class);

            if (response == null || response.length == 0) {
                log.warn("No holidays returned for {} {}", countryCode, year);
                return List.of();
            }

            List<Holiday> holidays = Arrays.stream(response)
                    .map(dto -> Holiday.builder()
                            .countryCode(countryCode)
                            .date(LocalDate.parse(dto.getDate()))
                            .name(dto.getName())
                            .localName(dto.getLocalName())
                            .year(year)
                            .global(Boolean.TRUE.equals(dto.getGlobal()))
                            .build())
                    // Deduplicate by countryCode + date + name before hitting DB
                    .collect(Collectors.collectingAndThen(
                            Collectors.toMap(
                                    h -> h.getCountryCode() + "|" + h.getDate() + "|" + h.getName(),
                                    h -> h,
                                    (existing, duplicate) -> existing   // keep first on collision
                            ),
                            map -> new ArrayList<>(map.values())
                    ));

            log.info("Fetched {} unique holidays for {} {}", holidays.size(), countryCode, year);
            holidays.forEach(holidayRepository::insertIgnoreDuplicate);
            return holidayRepository.findHolidaysSorted(countryCode, year);

        } catch (Exception ex) {
            log.error("Failed to fetch holidays for {}/{}: {}", countryCode, year, ex.getMessage(), ex);
            throw new ExternalApiException(
                    "Could not fetch holidays for " + countryCode + "/" + year + ": " + ex.getMessage(), ex);
        }
    }
}