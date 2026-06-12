package com.project.siwargi.controller;

import com.project.siwargi.model.Berita;
import com.project.siwargi.service.interface_service.BeritaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/berita")
@CrossOrigin(origins = "*")
public class BeritaController {

    @Autowired
    private BeritaService beritaService;

    @PostMapping
    public ResponseEntity<Berita> buatBerita(@RequestBody Berita berita) {
        return ResponseEntity.ok(beritaService.tambahBerita(berita));
    }

    @GetMapping
    public ResponseEntity<List<Berita>> ambilSemuaBerita() {
        return ResponseEntity.ok(beritaService.ambilSemuaBerita());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> hapusBerita(@PathVariable Long id) {
        beritaService.hapusBerita(id);
        return ResponseEntity.ok("Berita berhasil dihapus.");
    }
}