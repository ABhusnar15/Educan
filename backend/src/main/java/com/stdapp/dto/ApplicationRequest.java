package com.stdapp.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ApplicationRequest {
    private String fullName;
    private String studentId;
    private String course;
    private String dob;
    private String phone;
    private String reason;
}
