package com.docapp.doctorAppointment.service;

import com.docapp.doctorAppointment.dto.ApiResponse;
import com.docapp.doctorAppointment.model.Appointment;
import com.docapp.doctorAppointment.model.Doctor;
import com.docapp.doctorAppointment.model.User;
import com.docapp.doctorAppointment.repository.AppointmentRepository;
import com.docapp.doctorAppointment.repository.DoctorRepository;
import com.docapp.doctorAppointment.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    // Book Appointment
    public ApiResponse bookAppointment(Long userId, Long doctorId, String date){
        User user = userRepository.findById(userId).orElse(null);
        Doctor doctor = doctorRepository.findById(doctorId).orElse(null);

        if(user == null || doctor == null){
            return new ApiResponse("User or Doctor not found", false);
        }

        Appointment appointment =  new Appointment();
        appointment.setUser(user);
        appointment.setDoctor(doctor);
        appointment.setDate(date);
        appointment.setStatus("pending");

        appointmentRepository.save(appointment);
        return new ApiResponse("Appointment booked successfully", true);
    }

    // Get appointments for user
    public ApiResponse getUserAppointment(Long userId){
        List<Appointment> appointments = appointmentRepository.findByUserId(userId);
        return new ApiResponse(true, "Appointments fetched", appointments);
    }

    // Get appointments for doctor
    public ApiResponse getDoctorAppointments(Long userId){
        Doctor doctor = doctorRepository.findByUserId(userId).orElse(null);
        if(doctor == null){
            return new ApiResponse("Doctor not found", false);
        }

        List<Appointment> appointments = appointmentRepository.findByDoctorId(userId);
        return new ApiResponse(true, "Appointments fetched", appointments);
    }

    //Approve or reject appointments
    public ApiResponse updateAppointmentStatus(Long appointmentId, String status){
        Appointment appointment = appointmentRepository.findById(appointmentId).orElse(null);
        if(appointment == null){
            return new ApiResponse("Appointment not found", false);
        }
        appointment.setStatus(status);
        appointmentRepository.save(appointment);
        return new ApiResponse("Appointment status updated to "+status, true);
    }

    // Get all appointments - admin
    public ApiResponse getAllAppointments(){
        List<Appointment> appointments = appointmentRepository.findAll();
        return new ApiResponse(true, "All appointments fetched", appointments);
    }
}
