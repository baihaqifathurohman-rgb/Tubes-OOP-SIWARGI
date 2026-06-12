package com.project.siwargi.service.interface_service;

import com.project.siwargi.model.LayananAdministrasi;
import java.util.List;

public interface LayananAdministrasiService {
    LayananAdministrasi ajukanLayanan(LayananAdministrasi layanan);
    List<LayananAdministrasi> ambilSemuaLayanan();
    LayananAdministrasi ambilLayananBerdasarkanId(Long id);
    
    // PERBAIKAN: Menambahkan parameter String alasan di akhir
    LayananAdministrasi ubahStatusLayanan(Long id, String statusBaru, String alasan);
    
    void hapusLayanan(Long id);
}