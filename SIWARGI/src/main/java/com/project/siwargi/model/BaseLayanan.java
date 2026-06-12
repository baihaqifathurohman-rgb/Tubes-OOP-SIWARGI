package com.project.siwargi.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@MappedSuperclass 
public abstract class BaseLayanan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDateTime tanggalPengajuan;
    private String status; 
    
    // --- TAMBAHAN BARU: ALASAN PENOLAKAN ---
    @Column(columnDefinition = "TEXT")
    private String alasan; 

    @PrePersist
    protected void onCreate() {
        this.tanggalPengajuan = LocalDateTime.now();
        if (this.status == null) {
            this.status = "MENUNGGU";
        }
    }

    public abstract String getKeteranganLayanan();

    // Getter dan Setter
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public LocalDateTime getTanggalPengajuan() { return tanggalPengajuan; }
    public void setTanggalPengajuan(LocalDateTime tanggalPengajuan) { this.tanggalPengajuan = tanggalPengajuan; }

    public String getStatus() { return status; }
    public void setStatus(String status) { 
        if(status != null && !status.isEmpty()) {
            this.status = status; 
        }
    }

    // GETTER SETTER ALASAN
    public String getAlasan() { return alasan; }
    public void setAlasan(String alasan) { this.alasan = alasan; }
}