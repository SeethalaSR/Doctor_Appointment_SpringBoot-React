package com.docapp.doctorAppointment.dto;

import lombok.Data;

@Data
public class DoctorRequest {
    private String fullName;
    private String email;
    private String phone;
    private String address;
    private String specialization;
    private String experience;
    private double fees;
    private String timings;
}
