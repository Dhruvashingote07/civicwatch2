package com.civicwatch.backend.service;

import com.civicwatch.backend.dto.LoginRequest;
import com.civicwatch.backend.dto.LoginResponse;
import com.civicwatch.backend.dto.RegisterRequest;
import com.civicwatch.backend.dto.OAuthLoginRequest;
import com.civicwatch.backend.dto.RegisterResponse;
import com.civicwatch.backend.entity.User;
import com.civicwatch.backend.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public LoginResponse login(LoginRequest req) {
        Optional<User> maybe = userRepository.findByEmail(req.getEmail());
        if (maybe.isEmpty()) {
            throw new RuntimeException("User not found");
        }
        User user = maybe.get();
        if (!encoder.matches(req.getPassword(), user.getPasswordHash())) {
            throw new RuntimeException("Invalid credentials");
        }
        return LoginResponse.builder()
                .token("mock-jwt-token-12345")
                .type("Bearer")
                .userEmail(user.getEmail())
                .userName(user.getName())
                .role(user.getRole())
                .provider(user.getProvider() == null ? "password" : user.getProvider())
                .build();
    }

    public RegisterResponse register(RegisterRequest req) {
        if (userRepository.findByEmail(req.getEmail()).isPresent()) {
            throw new RuntimeException("Email already in use");
        }
        User user = User.builder()
                .name(req.getName())
                .email(req.getEmail())
                .passwordHash(encoder.encode(req.getPassword()))
                .role("CITIZEN")
                .provider("password")
                .build();
        user = userRepository.save(user);
        RegisterResponse resp = new RegisterResponse();
        resp.setMessage("User registered successfully");
        resp.setUserId(user.getId());
        return resp;
    }

    public LoginResponse oauthLogin(OAuthLoginRequest req) {
        // Note: In production, verify req.token with provider's public keys.
        String email = req.getEmail();
        String name = req.getName() != null ? req.getName() : "User";
        if (email == null || email.isBlank()) {
            throw new RuntimeException("Email required for OAuth in demo mode");
        }
        User user = userRepository.findByEmail(email).orElseGet(() -> {
            User u = User.builder()
                    .name(name)
                    .email(email)
                    .passwordHash(encoder.encode("oauth-placeholder"))
                    .role("CITIZEN")
                    .provider(req.getProvider())
                    .build();
            return userRepository.save(u);
        });
        // Ensure provider is updated
        if (user.getProvider() == null || !user.getProvider().equals(req.getProvider())) {
            user.setProvider(req.getProvider());
            userRepository.save(user);
        }
        return LoginResponse.builder()
                .token("mock-jwt-token-12345")
                .type("Bearer")
                .userEmail(user.getEmail())
                .userName(user.getName())
                .role(user.getRole())
                .provider(user.getProvider())
                .build();
    }
}
