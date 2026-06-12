package com.project.siwargi.repository;

import com.project.siwargi.model.Warga;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface WargaRepository extends JpaRepository<Warga, Long> {
    
    // Fungsi ajaib Spring Boot untuk mencocokkan username dan password
    Optional<Warga> findByUsernameAndPassword(String username, String password);
    
}