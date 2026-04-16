package com.example.belajarapi;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/mahasiswa")
public class MahasiswaController {

    @Autowired
    private MahasiswaRepository repository;

    // GET - Ambil semua mahasiswa yang ada
    @GetMapping
    public List<Mahasiswa> getAllMahasiswa() {
        return repository.findAll();
    }

    // POST - Tambah mahasiswa baru
    @PostMapping
    public Mahasiswa tambahMahasiswa(@RequestParam String nama) {
        Mahasiswa mahasiswa = new Mahasiswa();
        mahasiswa.setNama(nama);
        return repository.save(mahasiswa);
    }

    // DELETE - Hapus mahasiswa
    @DeleteMapping("/{id}")
    public String hapusMahasiswa(@PathVariable Long id) {
        repository.deleteById(id);
        return "Mahasiswa berhasil dihapus";
    }
}