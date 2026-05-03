package com.docapp.doctorAppointment.controller;

import com.docapp.doctorAppointment.dto.ApiResponse;
import com.docapp.doctorAppointment.dto.DoctorRequest;
import com.docapp.doctorAppointment.repository.UserRepository;
import com.docapp.doctorAppointment.security.JwtUtil;
import com.docapp.doctorAppointment.model.User;
import com.docapp.doctorAppointment.service.DoctorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/doctor")
public class DoctorController {

    @Autowired
    private DoctorService doctorService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepository userRepository;

    // Helper - get userId from token
    private Long getUserIdFromToken(String authHeader){
        String token = authHeader.substring(7);
        String email = jwtUtil.getEmailFromToken(token);
        User user = userRepository.findByEmail(email).orElse(null);

        return user != null ? user.getId(): null;
    }

    //Apply as Doctor
    @PostMapping("/apply")
    public ResponseEntity<ApiResponse> applyDoctor(@RequestHeader("Authorization") String authHeader, @RequestBody DoctorRequest request){
        Long userId = getUserIdFromToken(authHeader);
        return ResponseEntity.ok(doctorService.applyDoctor(userId, request));
    }

    // Get all approved doctors
    @GetMapping("/approved")
    public ResponseEntity<ApiResponse> getApprovedDoctors(){
        return ResponseEntity.ok(doctorService.getAllApprovedDoctors());
    }

    // Get all doctors - admin only
    @GetMapping("/all")
    public ResponseEntity<ApiResponse> getAllDoctors(){
        return ResponseEntity.ok(doctorService.getAllApprovedDoctors());
    }

    // Approve or reject - admin only
    @GetMapping("/status/{doctorId}")
    public ResponseEntity<ApiResponse> updateStatus(@PathVariable Long doctorId, @RequestParam String status){
        return ResponseEntity.ok(doctorService.updateDoctorStatus(doctorId, status));
    }

    // Get doctor profile by userId
    @GetMapping("/profile")
    public ResponseEntity<ApiResponse> getDoctorProfile(@RequestHeader("Authorization") String authHeader){
        Long userId = getUserIdFromToken(authHeader);
        return ResponseEntity.ok(doctorService.getDoctorByUserId(userId));
    }

}
