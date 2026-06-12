package com.project.siwargi.model;

import jakarta.persistence.*;

@Entity
public class LayananAdministrasi extends BaseLayanan {

    private String jenisSurat; // Misal: Surat Pengantar RT, Surat Domisili
    private String keperluan;

    @ManyToOne
    @JoinColumn(name = "warga_id", nullable = false)
    private Warga pemohon;

    @Override
    public String getKeteranganLayanan() {
        return "Permohonan " + jenisSurat + " untuk keperluan: " + keperluan;
    }

    // Getter Setter
    public String getJenisSurat() { return jenisSurat; }
    public void setJenisSurat(String jenisSurat) { this.jenisSurat = jenisSurat; }
    public String getKeperluan() { return keperluan; }
    public void setKeperluan(String keperluan) { this.keperluan = keperluan; }
    public Warga getPemohon() { return pemohon; }
    public void setPemohon(Warga pemohon) { this.pemohon = pemohon; }
}