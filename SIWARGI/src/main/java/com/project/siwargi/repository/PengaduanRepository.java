package com.project.siwargi.repository;

import com.project.siwargi.model.Pengaduan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PengaduanRepository extends JpaRepository<Pengaduan, Long> {
}