package com.docapp.doctorAppointment.service;

import com.docapp.doctorAppointment.dto.ApiResponse;
import com.docapp.doctorAppointment.dto.LoginRequest;
import com.docapp.doctorAppointment.dto.RegisterRequest;
import com.docapp.doctorAppointment.repository.UserRepository;
import com.docapp.doctorAppointment.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.docapp.doctorAppointment.model.User;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    public ApiResponse register (RegisterRequest request){
        //check if email already exists
        if(userRepository.existsByEmail(request.getEmail())){
            return new ApiResponse("Email already exists", false);
        }

        // create new user
        User user = new User();
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhone(request.getPhone());
        user.setRole(request.getRole() != null ? request.getRole() : "PATIENT");

        userRepository.save(user);
        return new ApiResponse("User registered successfully", true);
    }

    public ApiResponse login(LoginRequest request){
        //find user
        User user = userRepository.findByEmail(request.getEmail())
                .orElse(null);

        if(user == null){
            return new ApiResponse("User not found",false);
        }

        if(!passwordEncoder.matches(request.getPassword(), user.getPassword())){
            return new ApiResponse("Invalid credentials", false);
        }

        //generate token
        String token = jwtUtil.generateToken(user.getEmail());

        //return token + user info
        return new ApiResponse(true, "Login successfull",
                new java.util.HashMap<>(){{
                    put("token", token);
                    put("userId", user.getId());
                    put("fullName", user.getFullName());
                    put("email", user.getEmail());
                    put("role", user.getRole());
                    put("isDoctor", user.isDoctor());
                }});
    }
}















