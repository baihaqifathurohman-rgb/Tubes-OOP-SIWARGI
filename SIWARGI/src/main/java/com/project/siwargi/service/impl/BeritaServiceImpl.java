package com.project.siwargi.service.impl;

import com.project.siwargi.model.Berita;
import com.project.siwargi.repository.BeritaRepository;
import com.project.siwargi.service.interface_service.BeritaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class BeritaServiceImpl implements BeritaService {

    private final BeritaRepository beritaRepository;

    @Autowired
    public BeritaServiceImpl(BeritaRepository beritaRepository) {
        this.beritaRepository = beritaRepository;
    }

    @Override
    public Berita tambahBerita(Berita berita) {
        return beritaRepository.save(berita);
    }

    @Override
    public List<Berita> ambilSemuaBerita() {
        return beritaRepository.findAll();
    }

    @Override
    public void hapusBerita(Long id) {
        beritaRepository.deleteById(id);
    }
}