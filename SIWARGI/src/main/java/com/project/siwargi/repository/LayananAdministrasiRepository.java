package com.project.siwargi.repository;

import com.project.siwargi.model.LayananAdministrasi;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LayananAdministrasiRepository extends JpaRepository<LayananAdministrasi, Long> {
}