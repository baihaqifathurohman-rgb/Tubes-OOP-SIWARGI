package com.project.siwargi.service.interface_service;

import com.project.siwargi.model.Pengaduan;
import java.util.List;

public interface PengaduanService {
    Pengaduan tambahPengaduan(Pengaduan pengaduan);
    List<Pengaduan> ambilSemuaPengaduan();
    Pengaduan ambilPengaduanBerdasarkanId(Long id);
    
    // PERBAIKAN: Menambahkan parameter String alasan di akhir
    Pengaduan ubahStatusPengaduan(Long id, String statusBaru, String alasan);
    
    void hapusPengaduan(Long id);
}