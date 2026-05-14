package io.github.officialshubham.holiglobe.controller;

import io.github.officialshubham.holiglobe.dto.request.HolidayRequest;
import io.github.officialshubham.holiglobe.dto.response.ApiResponse;
import io.github.officialshubham.holiglobe.dto.response.CountryResponse;
import io.github.officialshubham.holiglobe.dto.response.HolidayResponse;
import io.github.officialshubham.holiglobe.mapper.HolidayMapper;
import io.github.officialshubham.holiglobe.service.HolidayService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Year;
import java.util.List;

@RestController
@RequestMapping("/api/v1/holidays")
@RequiredArgsConstructor
public class HolidayController {
    private final HolidayService holidayService;
    private final HolidayMapper holidayMapper;

    /**
     * GET /api/v1/holidays?countryCode=AU&year=2024
     * Returns holidays for a country+year. Fetches from API if not cached.
     */
    @GetMapping
    public ResponseEntity<ApiResponse<List<HolidayResponse>>> getHolidays(
            @RequestParam String countryCode,
            @RequestParam(required = false) Integer year) {
        int targetYear = (year != null) ? year : Year.now().getValue();
        List<HolidayResponse> data = holidayMapper.toResponseList(
                holidayService.getHolidays(countryCode, targetYear)
        );

        return ResponseEntity.ok(
                ApiResponse.ok("Holidays fetched for " + countryCode + " / " + targetYear, data)
        );
    }

    /**
     * POST /api/v1/holidays/sync
     * Body: { "countryCode": "AU", "year": 2024 }
     * Force re-fetch holidays from Nager API.
     */
    @PostMapping("/sync")
    public ResponseEntity<ApiResponse<List<HolidayResponse>>> syncHolidays(
            @Valid @RequestBody HolidayRequest request) {

        List<HolidayResponse> data = holidayMapper.toResponseList(
                holidayService.syncHolidaysFromApi(request.getCountryCode(), request.getYear())
        );

        return ResponseEntity.ok(
                ApiResponse.ok("Holidays synced for " + request.getCountryCode(), data)
        );
    }


}
