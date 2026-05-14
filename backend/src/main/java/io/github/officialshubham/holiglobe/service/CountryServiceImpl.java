package io.github.officialshubham.holiglobe.service;

import io.github.officialshubham.holiglobe.dto.external.NagerCountryDto;
import io.github.officialshubham.holiglobe.entity.Country;
import io.github.officialshubham.holiglobe.exception.ExternalApiException;
import io.github.officialshubham.holiglobe.exception.ResourceNotFoundException;
import io.github.officialshubham.holiglobe.repository.CountryRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Arrays;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class CountryServiceImpl implements CountryService {

    private final CountryRepository countryRepository;
    private final RestTemplate restTemplate;

    @Value("${nager.api.base-url}")
    private String nagerBaseUrl;

    @Override
    public List<Country> getAllCountries() {
        List<Country> countries = countryRepository.findAll();
        if (countries.isEmpty()) {
            log.info("No countries in DB — syncing from Nager API");
            return syncCountriesFromApi();
        }
        return countries;
    }

    @Override
    public List<Country> syncCountriesFromApi() {
        try {
            String url = nagerBaseUrl + "/AvailableCountries";
            log.info("Calling Nager API: {}", url);

            // Use array instead of List — more reliable with RestTemplate
            NagerCountryDto[] response = restTemplate.getForObject(url, NagerCountryDto[].class);

            if (response == null || response.length == 0) {
                throw new ExternalApiException("Nager API returned empty response");
            }

            List<Country> countries = Arrays.stream(response)
                    .map(dto -> Country.builder()
                            .countryCode(dto.getCountryCode())
                            .name(dto.getName())
                            .build())
                    .toList();

            log.info("Synced {} countries from Nager API", countries.size());
            return countryRepository.saveAll(countries);

        } catch (ExternalApiException ex) {
            throw ex;
        } catch (Exception ex) {
            log.error("Failed to fetch countries: {}", ex.getMessage(), ex);
            throw new ExternalApiException("Could not fetch country list: " + ex.getMessage(), ex);
        }
    }

    @Override
    public Country getByCode(String countryCode) {
        return countryRepository.findById(countryCode.toUpperCase())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Country not found: " + countryCode));
    }
}