package io.github.officialshubham.holiglobe.service;

import io.github.officialshubham.holiglobe.entity.Country;

import java.util.List;

public interface CountryService {
    List<Country> getAllCountries();
    List<Country> syncCountriesFromApi();
    Country getByCode(String countryCode);
}
