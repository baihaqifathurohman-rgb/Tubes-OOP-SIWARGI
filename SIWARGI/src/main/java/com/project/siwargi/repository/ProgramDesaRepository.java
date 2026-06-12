package com.project.siwargi.repository;

import com.project.siwargi.model.ProgramDesa;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProgramDesaRepository extends JpaRepository<ProgramDesa, Long> {
}