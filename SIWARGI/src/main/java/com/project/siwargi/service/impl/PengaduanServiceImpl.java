package com.project.siwargi.service.impl;

import com.project.siwargi.exception.ResourceNotFoundException;
import com.project.siwargi.model.Pengaduan;
import com.project.siwargi.repository.PengaduanRepository;
import com.project.siwargi.service.interface_service.PengaduanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service 
public class PengaduanServiceImpl implements PengaduanService {

    private final PengaduanRepository pengaduanRepository;

    @Autowired
    public PengaduanServiceImpl(PengaduanRepository pengaduanRepository) {
        this.pengaduanRepository = pengaduanRepository;
    }

    @Override
    public Pengaduan tambahPengaduan(Pengaduan pengaduan) { return pengaduanRepository.save(pengaduan); }

    @Override
    public List<Pengaduan> ambilSemuaPengaduan() { return pengaduanRepository.findAll(); }

    @Override
    public Pengaduan ambilPengaduanBerdasarkanId(Long id) {
        return pengaduanRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pengaduan dengan ID " + id + " tidak ditemukan di sistem!"));
    }

    @Override
    public Pengaduan ubahStatusPengaduan(Long id, String statusBaru, String alasan) {
        Pengaduan pengaduan = ambilPengaduanBerdasarkanId(id); 
        pengaduan.setStatus(statusBaru); 
        pengaduan.setAlasan(alasan); // SET ALASAN DARI ADMIN
        return pengaduanRepository.save(pengaduan); 
    }

    @Override
    public void hapusPengaduan(Long id) {
        Pengaduan pengaduan = ambilPengaduanBerdasarkanId(id);
        pengaduanRepository.delete(pengaduan);
    }
}