package io.github.officialshubham.holiglobe.controller;

import io.github.officialshubham.holiglobe.dto.response.ApiResponse;
import io.github.officialshubham.holiglobe.dto.response.CountryResponse;
import io.github.officialshubham.holiglobe.mapper.CountryMapper;
import io.github.officialshubham.holiglobe.service.CountryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/countries")
@RequiredArgsConstructor
public class CountryController {
    private final CountryService countryService;
    private final CountryMapper countryMapper;

    /**
     * GET /api/v1/countries
     * Returns all countries. Auto-syncs from Nager API if DB is empty.
     */
    @GetMapping
    public ResponseEntity<ApiResponse<List<CountryResponse>>> getAllCountries() {
        List<CountryResponse> data = countryMapper.toResponseList(
                countryService.getAllCountries()
        );
        return ResponseEntity.ok(ApiResponse.ok("Countries fetched successfully", data));
    }

    /**
     * POST /api/v1/countries/sync
     * Force re-sync all countries from Nager API.
     */
    @PostMapping("/sync")
    public ResponseEntity<ApiResponse<List<CountryResponse>>> syncCountries() {
        List<CountryResponse> data = countryMapper.toResponseList(
                countryService.syncCountriesFromApi()
        );
        return ResponseEntity.ok(ApiResponse.ok("Countries synced successfully", data));
    }

    /**
     * GET /api/v1/countries/{countryCode}
     * Get a single country by its code.
     */
    @GetMapping("/{countryCode}")
    public ResponseEntity<ApiResponse<CountryResponse>> getByCode(
            @PathVariable String countryCode) {
        CountryResponse data = countryMapper.toResponse(
                countryService.getByCode(countryCode)
        );
        return ResponseEntity.ok(ApiResponse.ok(data));
    }

}
