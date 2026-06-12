package com.project.siwargi.controller;

import com.project.siwargi.model.Warga;
import com.project.siwargi.repository.WargaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/warga")
@CrossOrigin(origins = "*") // Penting banget biar React lu ga diblokir
public class WargaController {

    @Autowired
    private WargaRepository wargaRepository;

    // Endpoint khusus buat ngecek login dari React
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String username = credentials.get("username");
        String password = credentials.get("password");

        // Spring Boot otomatis nyari ke MySQL pakai fungsi ajaib yang lu bikin tadi
        Optional<Warga> warga = wargaRepository.findByUsernameAndPassword(username, password);

        if (warga.isPresent()) {
            // Kalau ketemu, kirim data warganya ke React
            return ResponseEntity.ok(warga.get());
        } else {
            // Kalau salah, tolak mentah-mentah
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Username atau password salah!");
        }
    }
}