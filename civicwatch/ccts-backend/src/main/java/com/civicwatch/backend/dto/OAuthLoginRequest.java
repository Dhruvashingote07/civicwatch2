package com.civicwatch.backend.dto;

import lombok.Data;

@Data
public class OAuthLoginRequest {
    private String provider; // google, apple, microsoft
    private String token;    // id/access token from provider
    private String email;    // optional fallback when token parsing not implemented
    private String name;     // optional display name
}

