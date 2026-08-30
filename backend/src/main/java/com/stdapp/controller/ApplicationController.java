package com.stdapp.controller;

import com.stdapp.dto.ApplicationRequest;
import com.stdapp.model.Application;
import com.stdapp.service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST Controller for managing student applications.
 * Exposes endpoints to retrieve, create, update status, and delete student applications.
 */
@RestController
@RequestMapping("/applications")
@CrossOrigin(origins = "*")
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    /**
     * GET /applications - Retrieves all submitted student applications.
     * 
     * @return List of all application documents sorted by creation date descending.
     */
    @GetMapping
    public ResponseEntity<List<Application>> getAllApplications() {
        List<Application> applications = applicationService.getAllApplications();
        return ResponseEntity.ok(applications);
    }

    /**
     * POST /applications - Creates a new student application entry.
     * 
     * @param request Application payload containing fullName, studentId, course, dob, phone, and reason.
     * @return Created Application document with default status PENDING and timestamps.
     */
    @PostMapping
    public ResponseEntity<?> createApplication(@RequestBody ApplicationRequest request) {
        try {
            Application application = applicationService.createApplication(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(application);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * PATCH /applications/{id}?status=APPROVED - Updates the status of an application.
     * 
     * @param id MongoDB ObjectId of the target application document.
     * @param status New status string (APPROVED, REJECTED, PENDING).
     * @return Updated Application document.
     */
    @PatchMapping("/{id}")
    public ResponseEntity<?> updateStatus(@PathVariable String id, @RequestParam String status) {
        try {
            Application updatedApp = applicationService.updateApplicationStatus(id, status);
            return ResponseEntity.ok(updatedApp);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * DELETE /applications/{id} - Deletes a student application document.
     * 
     * @param id MongoDB ObjectId of the application to delete.
     * @return Success message upon removal.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteApplication(@PathVariable String id) {
        try {
            applicationService.deleteApplication(id);
            return ResponseEntity.ok(Map.of("message", "Application deleted successfully!"));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }
}
