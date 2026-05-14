package io.github.officialshubham.holiglobe.repository;

import io.github.officialshubham.holiglobe.entity.Country;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


@Repository
public interface CountryRepository extends JpaRepository<Country, String> {
    // countryCode is the primary key - findAll() etc all are inherited
}

