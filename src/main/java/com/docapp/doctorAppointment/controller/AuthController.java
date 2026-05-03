package com.docapp.doctorAppointment.controller;

import com.docapp.doctorAppointment.dto.ApiResponse;
import com.docapp.doctorAppointment.dto.LoginRequest;
import com.docapp.doctorAppointment.dto.RegisterRequest;
import com.docapp.doctorAppointment.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse> register(@RequestBody RegisterRequest request){
        ApiResponse response = authService.register(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse> login (@RequestBody LoginRequest request){
        ApiResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }
}
