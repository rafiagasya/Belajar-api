package com.example.belajarapi;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final JwtUtil jwtUtil;

    @Autowired
    public AuthController(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/login")
    public String login (@RequestParam String username,
                         @RequestParam String password) {
        if (username.equals("admin") && password.equals("admin123")) {
            return jwtUtil.generateToken(username);
        } else {
            return "Username atau password salah";
        }
    }
}