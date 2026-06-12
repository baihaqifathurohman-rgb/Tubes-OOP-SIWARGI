package com.project.siwargi.service.impl;

import com.project.siwargi.exception.ResourceNotFoundException;
import com.project.siwargi.model.Warga;
import com.project.siwargi.repository.WargaRepository;
import com.project.siwargi.service.interface_service.WargaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WargaServiceImpl implements WargaService {

    private final WargaRepository wargaRepository;

    @Autowired
    public WargaServiceImpl(WargaRepository wargaRepository) {
        this.wargaRepository = wargaRepository;
    }

    @Override
    public Warga tambahWarga(Warga warga) {
        return wargaRepository.save(warga);
    }

    @Override
    public List<Warga> ambilSemuaWarga() {
        return wargaRepository.findAll();
    }

    @Override
    public Warga ambilWargaBerdasarkanId(Long id) {
        return wargaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Warga dengan ID " + id + " tidak ditemukan!"));
    }

    @Override
    public Warga perbaruiWarga(Long id, Warga detailWarga) {
        Warga wargaAda = ambilWargaBerdasarkanId(id);
        wargaAda.setNik(detailWarga.getNik());
        wargaAda.setNamaLengkap(detailWarga.getNamaLengkap());
        wargaAda.setNomorTelepon(detailWarga.getNomorTelepon());
        return wargaRepository.save(wargaAda);
    }

    @Override
    public void hapusWarga(Long id) {
        Warga warga = ambilWargaBerdasarkanId(id);
        wargaRepository.delete(warga);
    }
}