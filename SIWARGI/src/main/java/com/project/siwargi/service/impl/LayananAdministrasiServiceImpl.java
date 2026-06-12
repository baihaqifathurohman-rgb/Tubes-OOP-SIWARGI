package com.project.siwargi.service.impl;

import com.project.siwargi.exception.ResourceNotFoundException;
import com.project.siwargi.model.LayananAdministrasi;
import com.project.siwargi.repository.LayananAdministrasiRepository;
import com.project.siwargi.service.interface_service.LayananAdministrasiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class LayananAdministrasiServiceImpl implements LayananAdministrasiService {

    private final LayananAdministrasiRepository administrasiRepository;

    @Autowired
    public LayananAdministrasiServiceImpl(LayananAdministrasiRepository administrasiRepository) {
        this.administrasiRepository = administrasiRepository;
    }

    @Override
    public LayananAdministrasi ajukanLayanan(LayananAdministrasi layanan) { return administrasiRepository.save(layanan); }

    @Override
    public List<LayananAdministrasi> ambilSemuaLayanan() { return administrasiRepository.findAll(); }

    @Override
    public LayananAdministrasi ambilLayananBerdasarkanId(Long id) {
        return administrasiRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Layanan Administrasi dengan ID " + id + " tidak ditemukan!"));
    }

    @Override
    public LayananAdministrasi ubahStatusLayanan(Long id, String statusBaru, String alasan) {
        LayananAdministrasi layanan = ambilLayananBerdasarkanId(id);
        layanan.setStatus(statusBaru);
        layanan.setAlasan(alasan); // SET ALASAN DARI ADMIN
        return administrasiRepository.save(layanan);
    }

    @Override
    public void hapusLayanan(Long id) {
        LayananAdministrasi layanan = ambilLayananBerdasarkanId(id);
        administrasiRepository.delete(layanan);
    }
}