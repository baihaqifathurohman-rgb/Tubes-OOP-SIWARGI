package com.project.siwargi.service.interface_service;

import com.project.siwargi.model.ProgramDesa;
import java.util.List;

public interface ProgramDesaService {
    ProgramDesa tambahProgram(ProgramDesa program);
    List<ProgramDesa> ambilSemuaProgram();
    ProgramDesa ambilProgramBerdasarkanId(Long id);
    void hapusProgram(Long id);
}