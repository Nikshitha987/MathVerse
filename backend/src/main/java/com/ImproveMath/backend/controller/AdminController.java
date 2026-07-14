package com.ImproveMath.backend.controller;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ImproveMath.backend.model.Admin;
import com.ImproveMath.backend.model.LoginRequest;
import com.ImproveMath.backend.repository.AdminRepository;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    @Autowired
    private AdminRepository adminRepository;


    @PostMapping("/login")
public String login(@RequestBody LoginRequest request) {

    System.out.println("Username entered: " + request.getUsername());
    System.out.println("Password entered: " + request.getPassword());

    Optional<Admin> admin = adminRepository.findByUsername(request.getUsername());

    if (admin.isPresent()) {

        System.out.println("User found in database");
        System.out.println("Database password: " + admin.get().getPassword());

        if (admin.get().getPassword().equals(request.getPassword())) {
            return "Login Successful";
        }

    } else {

        System.out.println("User NOT found");

    }

    return "Invalid Username or Password";
}
}


    