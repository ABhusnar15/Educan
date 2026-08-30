package com.stdapp.service;

import com.stdapp.dto.ApplicationRequest;
import com.stdapp.model.Application;
import com.stdapp.repository.ApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.Optional;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    public List<Application> getAllApplications() {
        return applicationRepository.findAllByOrderByCreatedAtDesc();
    }

    public Application createApplication(ApplicationRequest request) {
        Application application = new Application();
        application.setFullName(request.getFullName());
        application.setStudentId(request.getStudentId());
        application.setCourse(request.getCourse());
        application.setDob(request.getDob());
        application.setPhone(request.getPhone());
        application.setReason(request.getReason());
        application.setStatus("PENDING");
        
        Date now = new Date();
        application.setCreatedAt(now);
        application.setUpdatedAt(now);

        return applicationRepository.save(application);
    }

    public Application updateApplicationStatus(String id, String status) {
        Optional<Application> appOpt = applicationRepository.findById(id);
        if (appOpt.isEmpty()) {
            throw new RuntimeException("Application not found with ID: " + id);
        }

        String uppercaseStatus = status.toUpperCase();
        if (!List.of("PENDING", "APPROVED", "REJECTED").contains(uppercaseStatus)) {
            throw new RuntimeException("Invalid status value: " + status + ". Allowed values: PENDING, APPROVED, REJECTED.");
        }

        Application application = appOpt.get();
        application.setStatus(uppercaseStatus);
        application.setUpdatedAt(new Date());

        return applicationRepository.save(application);
    }

    public void deleteApplication(String id) {
        if (!applicationRepository.existsById(id)) {
            throw new RuntimeException("Application not found with ID: " + id);
        }
        applicationRepository.deleteById(id);
    }
}
