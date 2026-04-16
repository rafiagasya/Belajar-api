package com.example.belajarapi;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/produk")
public class ProdukController {

    @Autowired
    private ProdukRepository repository;

    // GET - Ambil semua produk
    @GetMapping
    public List<Produk> getAllProduk() {
        return repository.findAll();
    }

    // POST - Tambah produk baru
    @PostMapping
    public Produk tambahProduk(@RequestBody Produk produk) {
        return repository.save(produk);
    }

    // DELETE - Hapus produk
    @DeleteMapping("/{id}")
    public String hapusProduk(@PathVariable Long id) {
        repository.deleteById(id);
        return "Produk berhasil dihapus!";
    }
}