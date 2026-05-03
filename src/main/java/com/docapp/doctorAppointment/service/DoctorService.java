package com.docapp.doctorAppointment.service;

import com.docapp.doctorAppointment.dto.ApiResponse;
import com.docapp.doctorAppointment.dto.DoctorRequest;
import com.docapp.doctorAppointment.model.Doctor;
import com.docapp.doctorAppointment.model.User;
import com.docapp.doctorAppointment.repository.DoctorRepository;
import com.docapp.doctorAppointment.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DoctorService {

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private UserRepository userRepository;

    // apply as doctor
    public ApiResponse applyDoctor (Long userId, DoctorRequest request){

        User user = userRepository.findById(userId).orElse(null);

        if(user == null){
            return new ApiResponse("User not found", false);
        }

        //check already applied doctor
        if(doctorRepository.findById(userId).isPresent()){
            return new ApiResponse("Already applied as doctor", false);
        }

        Doctor doctor = new Doctor();
        doctor.setUser(user);
        doctor.setFullName(request.getFullName());
        doctor.setEmail(request.getEmail());
        doctor.setPhone(request.getPhone());
        doctor.setAddress(request.getAddress());
        doctor.setSpecialization(request.getSpecialization());
        doctor.setExperience(request.getExperience());
        doctor.setFees(request.getFees());
        doctor.setTimings(request.getTimings());
        doctor.setStatus("pending");

        doctorRepository.save(doctor);
        return new ApiResponse("Doctor Application submitted successfully", true);
    }

    // get all approved doctor
    public ApiResponse getAllApprovedDoctors(){
        List<Doctor> doctors = doctorRepository.findByStatus("approved");
        return new ApiResponse("All doctors fetched", true);
    }

    // approve or reject doctor
    public ApiResponse updateDoctorStatus(Long doctorid, String status){
        Doctor doctor = doctorRepository.findById(doctorid).orElse(null);
        if(doctor == null){
            return new ApiResponse("Doctor not found", false);
        }

        doctor.setStatus(status);
        doctorRepository.save(doctor);

        // if approved update user isDoctor flag
        if(status.equals("approved")){
            User user = doctor.getUser();
            user.setDoctor(true);
            userRepository.save(user);
        }
        return new ApiResponse("Doctor status update to "+status, true);
    }

    // get doctor by userID
    public ApiResponse getDoctorByUserId(Long userId){
        Doctor doctor = doctorRepository.findByUserId(userId).orElse(null);
        if(doctor == null){
            return new ApiResponse("Doctor profile not found", false);
        }
        return new ApiResponse(true,"Doctor fetched", doctor);
    }

}
