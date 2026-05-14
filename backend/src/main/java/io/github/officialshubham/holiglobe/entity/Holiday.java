package io.github.officialshubham.holiglobe.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(
        name = "holidays",
        uniqueConstraints = @UniqueConstraint(
                columnNames = {"country_code", "date", "name"}
        )
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Holiday {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "country_code", nullable = false, length = 3)
    private String countryCode;

    @Column(name = "date", nullable = false)
    private LocalDate date;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "local_name")
    private String localName;

    @Column(name = "year", nullable = false)
    private Integer year;

    @Column(name = "is_global")
    private Boolean global;

}
