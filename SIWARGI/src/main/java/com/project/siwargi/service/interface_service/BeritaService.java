package com.project.siwargi.service.interface_service;

import com.project.siwargi.model.Berita;
import java.util.List;

public interface BeritaService {
    Berita tambahBerita(Berita berita);
    List<Berita> ambilSemuaBerita();
    void hapusBerita(Long id);
}