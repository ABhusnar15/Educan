package com.stdapp.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.Date;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "applications")
public class Application {

    @Id
    private String id;
    private String fullName;
    private String studentId;
    private String course;
    private String dob;
    private String phone;
    private String reason;
    private String status; // PENDING, APPROVED, REJECTED
    private Date createdAt;
    private Date updatedAt;
}
