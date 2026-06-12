package com.project.siwargi.model;

import jakarta.persistence.*;
import java.util.List;

@Entity
public class Warga {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nik;
    private String namaLengkap;
    private String nomorTelepon;

    // --- TAMBAHAN UNTUK FITUR LOGIN & ROLE ---
    @Column(unique = true)
    private String username;
    
    private String password;
    
    @Enumerated(EnumType.STRING) // Memaksa Spring Boot menyimpan Enum sebagai Teks ('WARGA' / 'ADMIN')
    private Role role; 
    // -----------------------------------------

    // Relasi Many-to-Many ke ProgramDesa
    @ManyToMany
    @JoinTable(
        name = "partisipasi_program",
        joinColumns = @JoinColumn(name = "warga_id"),
        inverseJoinColumns = @JoinColumn(name = "program_id")
    )
    private List<ProgramDesa> programDiikuti;

    // Getter Setter
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getNik() { return nik; }
    public void setNik(String nik) { this.nik = nik; }
    
    public String getNamaLengkap() { return namaLengkap; }
    public void setNamaLengkap(String namaLengkap) { this.namaLengkap = namaLengkap; }
    
    public String getNomorTelepon() { return nomorTelepon; }
    public void setNomorTelepon(String nomorTelepon) { this.nomorTelepon = nomorTelepon; }
    
    public List<ProgramDesa> getProgramDiikuti() { return programDiikuti; }
    public void setProgramDiikuti(List<ProgramDesa> programDiikuti) { this.programDiikuti = programDiikuti; }

    // --- GETTER SETTER UNTUK LOGIN & ROLE ---
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    // Tipe data diubah menjadi Enum Role
    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
}