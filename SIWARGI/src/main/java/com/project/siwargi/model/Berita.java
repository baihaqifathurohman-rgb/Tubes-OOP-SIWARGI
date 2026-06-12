package com.project.siwargi.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class Berita {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String judul;

    @Column(columnDefinition = "TEXT")
    private String caption;

    
    @Column(columnDefinition = "LONGTEXT")
    private String gambarBase64;

    private LocalDateTime tanggalPosting;

    @PrePersist
    protected void onCreate() { this.tanggalPosting = LocalDateTime.now(); }

    // Getter & Setter
    public Long getId() { return id; }
    public String getJudul() { return judul; }
    public void setJudul(String judul) { this.judul = judul; }
    
    public String getCaption() { return caption; }
    public void setCaption(String caption) { this.caption = caption; }
    
    public LocalDateTime getTanggalPosting() { return tanggalPosting; }

    // GETTER SETTER GAMBAR BARU
    public String getGambarBase64() { return gambarBase64; }
    public void setGambarBase64(String gambarBase64) { this.gambarBase64 = gambarBase64; }
}