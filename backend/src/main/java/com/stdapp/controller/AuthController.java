package com.stdapp.controller;

import com.stdapp.dto.AuthResponse;
import com.stdapp.dto.LoginRequest;
import com.stdapp.dto.SignupRequest;
import com.stdapp.model.User;
import com.stdapp.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Authentication REST Controller handling user registration and login endpoints.
 * Provides endpoints for signing up new accounts and authenticating existing credentials.
 */
@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private AuthService authService;

    /**
     * POST /auth/signup - Registers a new user account.
     * 
     * @param request Signup payload containing name, email, and password.
     * @return ResponseEntity with HTTP 201 Created and user details, or HTTP 400 Bad Request on failure.
     */
    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody SignupRequest request) {
        try {
            User user = authService.signup(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "message", "User registered successfully!",
                "user", Map.of("id", user.getId(), "name", user.getName(), "email", user.getEmail())
            ));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * POST /auth/login - Authenticates user credentials and issues a JWT token.
     * 
     * @param request Login payload containing email and password.
     * @return ResponseEntity with HTTP 200 OK and AuthResponse payload, or HTTP 401 Unauthorized.
     */
    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody LoginRequest request) {
        try {
            AuthResponse response = authService.login(request);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", e.getMessage()));
        }
    }
}
