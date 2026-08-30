package com.stdapp.service;

import com.stdapp.config.JwtUtil;
import com.stdapp.dto.AuthResponse;
import com.stdapp.dto.LoginRequest;
import com.stdapp.dto.SignupRequest;
import com.stdapp.model.User;
import com.stdapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    public User signup(SignupRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email address is already in use!");
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        return userRepository.save(user);
    }

    public AuthResponse login(LoginRequest request) {
        // Special case for default Admin credentials if not in database
        if ("admin@gmail.com".equalsIgnoreCase(request.getEmail()) && "admin".equals(request.getPassword())) {
            String token = jwtUtil.generateToken("admin@gmail.com");
            return new AuthResponse("LOGIN_SUCCESS", token, "System Administrator", "admin@gmail.com");
        }

        Optional<User> userOpt = userRepository.findByEmail(request.getEmail());
        if (userOpt.isEmpty()) {
            throw new RuntimeException("Invalid email or password!");
        }

        User user = userOpt.get();
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password!");
        }

        String token = jwtUtil.generateToken(user.getEmail());
        return new AuthResponse("LOGIN_SUCCESS", token, user.getName(), user.getEmail());
    }
}
