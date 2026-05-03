package com.docapp.doctorAppointment.controller;

import com.docapp.doctorAppointment.dto.ApiResponse;
import com.docapp.doctorAppointment.model.User;
import com.docapp.doctorAppointment.repository.UserRepository;
import com.docapp.doctorAppointment.security.JwtUtil;
import com.docapp.doctorAppointment.service.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/appointment")
public class AppointmentController {
    @Autowired
    private AppointmentService appointmentService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepository userRepository;

    private Long getUserIdFromToken(String authHeader) {
        String token = authHeader.substring(7);
        String email = jwtUtil.getEmailFromToken(token);
        User user = userRepository.findByEmail(email).orElse(null);
        return user != null ? user.getId() : null;
    }

    // Book appointment
    @PostMapping("/book")
    public ResponseEntity<ApiResponse> book(
            @RequestHeader("Authorization") String authHeader,
            @RequestParam Long doctorId,
            @RequestParam String date) {
        Long userId = getUserIdFromToken(authHeader);
        return ResponseEntity.ok(appointmentService.bookAppointment(userId, doctorId, date));
    }

    // Get user appointments
    @GetMapping("/user")
    public ResponseEntity<ApiResponse> getUserAppointments(
            @RequestHeader("Authorization") String authHeader) {
        Long userId = getUserIdFromToken(authHeader);
        return ResponseEntity.ok(appointmentService.getUserAppointment(userId));
    }

    // Get doctor appointments
    @GetMapping("/doctor")
    public ResponseEntity<ApiResponse> getDoctorAppointments(
            @RequestHeader("Authorization") String authHeader) {
        Long userId = getUserIdFromToken(authHeader);
        return ResponseEntity.ok(appointmentService.getDoctorAppointments(userId));
    }

    // Update appointment status
    @PutMapping("/status/{appointmentId}")
    public ResponseEntity<ApiResponse> updateStatus(
            @PathVariable Long appointmentId,
            @RequestParam String status) {
        return ResponseEntity.ok(appointmentService.updateAppointmentStatus(appointmentId, status));
    }

    // Get all — admin
    @GetMapping("/all")
    public ResponseEntity<ApiResponse> getAllAppointments() {
        return ResponseEntity.ok(appointmentService.getAllAppointments());
    }
}
