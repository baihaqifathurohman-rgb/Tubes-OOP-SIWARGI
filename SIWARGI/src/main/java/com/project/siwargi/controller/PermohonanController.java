package com.project.siwargi.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.project.siwargi.model.Pengaduan;
import com.project.siwargi.model.LayananAdministrasi;

import com.project.siwargi.service.interface_service.PengaduanService;
import com.project.siwargi.service.interface_service.LayananAdministrasiService;

import java.util.List;

@RestController
@RequestMapping("/api/permohonan")
@CrossOrigin(origins = "*") 
public class PermohonanController {

    @Autowired
    private PengaduanService pengaduanService;

    @Autowired
    private LayananAdministrasiService administrasiService;


    @PostMapping("/pengaduan")
    public ResponseEntity<Pengaduan> buatPengaduan(@RequestBody Pengaduan pengaduan) {
        return ResponseEntity.ok(pengaduanService.tambahPengaduan(pengaduan));
    }

    @GetMapping("/pengaduan")
    public ResponseEntity<List<Pengaduan>> ambilSemuaPengaduan() {
        return ResponseEntity.ok(pengaduanService.ambilSemuaPengaduan());
    }

    @GetMapping("/pengaduan/{id}")
    public ResponseEntity<Pengaduan> ambilPengaduanById(@PathVariable Long id) {
        return ResponseEntity.ok(pengaduanService.ambilPengaduanBerdasarkanId(id));
    }

    // PERBAIKAN: Menambahkan parameter alasan (opsional) untuk menangkap alasan penolakan
    @PutMapping("/pengaduan/{id}/status")
    public ResponseEntity<Pengaduan> updateStatusPengaduan(
            @PathVariable Long id, 
            @RequestParam String status,
            @RequestParam(required = false) String alasan) {
        return ResponseEntity.ok(pengaduanService.ubahStatusPengaduan(id, status, alasan));
    }

    @DeleteMapping("/pengaduan/{id}")
    public ResponseEntity<String> hapusPengaduan(@PathVariable Long id) {
        pengaduanService.hapusPengaduan(id);
        return ResponseEntity.ok("Pengaduan dengan ID " + id + " berhasil dihapus.");
    }


    @PostMapping("/administrasi")
    public ResponseEntity<LayananAdministrasi> buatAdministrasi(@RequestBody LayananAdministrasi administrasi) {
        return ResponseEntity.ok(administrasiService.ajukanLayanan(administrasi));
    }

    @GetMapping("/administrasi")
    public ResponseEntity<List<LayananAdministrasi>> ambilSemuaAdministrasi() {
        return ResponseEntity.ok(administrasiService.ambilSemuaLayanan());
    }

    @GetMapping("/administrasi/{id}")
    public ResponseEntity<LayananAdministrasi> ambilAdministrasiById(@PathVariable Long id) {
        return ResponseEntity.ok(administrasiService.ambilLayananBerdasarkanId(id));
    }

    // PERBAIKAN: Menambahkan parameter alasan (opsional) untuk menangkap alasan penolakan
    @PutMapping("/administrasi/{id}/status")
    public ResponseEntity<LayananAdministrasi> updateStatusAdministrasi(
            @PathVariable Long id, 
            @RequestParam String status,
            @RequestParam(required = false) String alasan) {
        return ResponseEntity.ok(administrasiService.ubahStatusLayanan(id, status, alasan));
    }

    @DeleteMapping("/administrasi/{id}")
    public ResponseEntity<String> hapusAdministrasi(@PathVariable Long id) {
        administrasiService.hapusLayanan(id);
        return ResponseEntity.ok("Layanan Administrasi dengan ID " + id + " berhasil dihapus.");
    }
}