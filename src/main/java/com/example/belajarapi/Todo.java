package com.example.belajarapi;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
@Table(name = "todo")
public class Todo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Task tidak boleh kosong!")
    @Size(min = 3, max = 100, message = "Task harus antara 3-100 karakter!")
    private String task;

    private boolean selesai = false;

    // Getter dan Setter
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTask() { return task; }
    public void setTask(String task) { this.task = task; }

    public boolean isSelesai() { return selesai; }
    public void setSelesai(boolean selesai) { this.selesai = selesai; }
}