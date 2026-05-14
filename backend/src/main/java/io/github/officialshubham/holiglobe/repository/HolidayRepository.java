package io.github.officialshubham.holiglobe.repository;

import io.github.officialshubham.holiglobe.entity.Holiday;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository
public interface HolidayRepository extends JpaRepository<Holiday, Long> {

    List<Holiday> findByCountryCodeAndYear(String countryCode, Integer year);

    boolean existsByCountryCodeAndYear(String countryCode, Integer year);

    @Query("SELECT h FROM Holiday h WHERE h.countryCode = :code AND h.year = :year ORDER BY h.date ASC")
    List<Holiday> findHolidaysSorted(@Param("code") String countryCode, @Param("year") Integer year);

    // Safe insert — silently skips if the unique key already exists
    @Modifying
    @Transactional
    @Query(value = """
        INSERT INTO holidays (country_code, date, is_global, local_name, name, year)
        VALUES (:#{#h.countryCode}, :#{#h.date}, :#{#h.global}, :#{#h.localName}, :#{#h.name}, :#{#h.year})
        ON CONFLICT (country_code, date, name) DO NOTHING
        """, nativeQuery = true)
    void insertIgnoreDuplicate(@Param("h") Holiday h);
}
