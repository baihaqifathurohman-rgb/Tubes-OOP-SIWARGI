package com.project.siwargi.model;

import jakarta.persistence.*;

@Entity
public class ProgramDesa {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String namaProgram;
    private String deskripsi;

    // Getter Setter
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNamaProgram() { return namaProgram; }
    public void setNamaProgram(String namaProgram) { this.namaProgram = namaProgram; }
    public String getDeskripsi() { return deskripsi; }
    public void setDeskripsi(String deskripsi) { this.deskripsi = deskripsi; }
}