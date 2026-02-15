package com.civicwatch.backend.controller;

import com.civicwatch.backend.dto.LoginResponse;
import com.civicwatch.backend.dto.OAuthLoginRequest;
import com.civicwatch.backend.service.AuthService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth/oauth")
@CrossOrigin(origins = "http://localhost:5173")
public class OAuthController {

    private final AuthService authService;

    public OAuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/{provider}")
    public LoginResponse loginWithProvider(@PathVariable String provider, @RequestBody OAuthLoginRequest req) {
        req.setProvider(provider);
        return authService.oauthLogin(req);
    }
}

