package com.example.belajarapi;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/todo")
public class TodoController {

    @Autowired
    private TodoRepository repository;

    // GET - Ambil semua todo
    @GetMapping
    public List<Todo> getAllTodo() {
        return repository.findAll();
    }

    // POST - tambah todo baru
    @PostMapping
    public Todo tambahTodo(@Valid @RequestParam String task) {
        Todo todo = new Todo();
        todo.setTask(task);
        return repository.save(todo);
    }

    // PUT - Update status selesai
    @PutMapping("/{id}")
    public Todo updateTodo(@PathVariable Long id) {
        Todo todo = repository.findById(id).get();
        todo.setSelesai(true);
        return repository.save(todo);
    }

    // DELETE - Hapus todo
    @DeleteMapping("/{id}")
    public String hapusTodo(@PathVariable Long id) {
        repository.deleteById(id);
        return "Todo Berhasil di hapus";
    }
}