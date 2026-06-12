package com.project.siwargi.service.impl;

import com.project.siwargi.exception.ResourceNotFoundException;
import com.project.siwargi.model.ProgramDesa;
import com.project.siwargi.repository.ProgramDesaRepository;
import com.project.siwargi.service.interface_service.ProgramDesaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProgramDesaServiceImpl implements ProgramDesaService {

    private final ProgramDesaRepository programDesaRepository;

    @Autowired
    public ProgramDesaServiceImpl(ProgramDesaRepository programDesaRepository) {
        this.programDesaRepository = programDesaRepository;
    }

    @Override
    public ProgramDesa tambahProgram(ProgramDesa program) {
        return programDesaRepository.save(program);
    }

    @Override
    public List<ProgramDesa> ambilSemuaProgram() {
        return programDesaRepository.findAll();
    }

    @Override
    public ProgramDesa ambilProgramBerdasarkanId(Long id) {
        return programDesaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Program Desa dengan ID " + id + " tidak ditemukan!"));
    }

    @Override
    public void hapusProgram(Long id) {
        ProgramDesa program = ambilProgramBerdasarkanId(id);
        programDesaRepository.delete(program);
    }
}