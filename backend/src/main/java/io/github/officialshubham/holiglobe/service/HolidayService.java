package io.github.officialshubham.holiglobe.service;

import io.github.officialshubham.holiglobe.entity.Holiday;

import java.util.List;

public interface HolidayService {
    List<Holiday> getHolidays(String countryCode, Integer year);
    List<Holiday> syncHolidaysFromApi(String countryCode, Integer year);
}
