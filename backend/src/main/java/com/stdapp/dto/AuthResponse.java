package com.stdapp.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {
    private String status;
    private String token;
    private String name;
    private String email;

    public AuthResponse(String status, String token) {
        this.status = status;
        this.token = token;
    }
}
