package com.civicwatch.backend.controller;

import com.civicwatch.backend.dto.LoginRequest;
import com.civicwatch.backend.dto.LoginResponse;
import com.civicwatch.backend.dto.RegisterRequest;
import com.civicwatch.backend.dto.RegisterResponse;
import com.civicwatch.backend.service.AuthService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @PostMapping("/register")
    public RegisterResponse register(@RequestBody RegisterRequest request) {
        return authService.register(request);
    }
}
