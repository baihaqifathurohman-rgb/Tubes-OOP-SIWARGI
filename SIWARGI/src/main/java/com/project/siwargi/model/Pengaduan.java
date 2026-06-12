package com.project.siwargi.model;

import jakarta.persistence.*;

@Entity
public class Pengaduan extends BaseLayanan { // Inheritance

    private String kategori; // Misal: Infrastruktur, Keamanan
    private String deskripsiKeluhan;
    
    // --- TAMBAHAN BARU UNTUK LOKASI ---
    private String lokasiKejadian;

    // Relasi Many-to-One (Banyak pengaduan bisa dibuat 1 warga)
    @ManyToOne
    @JoinColumn(name = "warga_id", nullable = false)
    private Warga pelapor;

    // Polymorphism
    @Override
    public String getKeteranganLayanan() {
        return "Pengaduan Kategori: " + kategori + " di " + lokasiKejadian + " - " + deskripsiKeluhan;
    }

    // Getter Setter
    public String getKategori() { return kategori; }
    public void setKategori(String kategori) { this.kategori = kategori; }
    
    public String getDeskripsiKeluhan() { return deskripsiKeluhan; }
    public void setDeskripsiKeluhan(String deskripsiKeluhan) { this.deskripsiKeluhan = deskripsiKeluhan; }
    
    public Warga getPelapor() { return pelapor; }
    public void setPelapor(Warga pelapor) { this.pelapor = pelapor; }

    // --- GETTER SETTER UNTUK LOKASI ---
    public String getLokasiKejadian() { return lokasiKejadian; }
    public void setLokasiKejadian(String lokasiKejadian) { this.lokasiKejadian = lokasiKejadian; }
}