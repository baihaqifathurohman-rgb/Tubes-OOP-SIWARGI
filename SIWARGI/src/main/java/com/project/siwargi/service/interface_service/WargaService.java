package com.project.siwargi.service.interface_service;

import com.project.siwargi.model.Warga;
import java.util.List;

public interface WargaService {
    Warga tambahWarga(Warga warga);
    List<Warga> ambilSemuaWarga();
    Warga ambilWargaBerdasarkanId(Long id);
    Warga perbaruiWarga(Long id, Warga detailWarga);
    void hapusWarga(Long id);
}