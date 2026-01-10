package com.tutorials.repository;

import com.tutorials.model.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface PatientRepository extends JpaRepository<Patient, Long> {

    @Query("select p from Patient p left join fetch p.doctor where p.id = :id")
    Optional<Patient> findByIdWithDoctor(@Param("id") Long id);
}
