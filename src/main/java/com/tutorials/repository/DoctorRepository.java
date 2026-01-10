package com.tutorials.repository;

import com.tutorials.model.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {

    @Query("select d from Doctor d left join fetch d.patients where d.id = :id")
    Optional<Doctor> findByIdWithPatients(@Param("id") Long id);
}
