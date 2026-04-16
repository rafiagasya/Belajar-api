package com.example.belajarapi;

import jakarta.persistence.*;

@Entity
@Table(name = "produk")
public class Produk {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nama;
    private String deskripsi;
    private double harga;
    private String gambar;
    private String kategori;
    private String location;

    public Long getId() {return id;}
    public void setId(Long id) {this.id = id;}

    public String getLocation() {return location;}
    public void setLocation(String location) {this.location = location;}

    public String getNama() {return nama;}
    public void setNama(String nama) {this.nama = nama;}

    public String getDeskripsi() {return deskripsi;}
    public void setDeskripsi(String deskripsi) {this.deskripsi = deskripsi;}

    public double getHarga() {return harga;}
    public void setHarga(double harga) {this.harga = harga;}

    public String getGambar() {return gambar;}
    public void setGambar(String gambar) {this.gambar = gambar;}

    public String getKategori() {return kategori;}
    public void setKategori(String kategori) {this.kategori = kategori;}
}