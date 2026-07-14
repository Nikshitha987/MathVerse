package com.ImproveMath.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ImproveMath.backend.model.TrialBooking;
import com.ImproveMath.backend.repository.TrialBookingRepository;

@RestController
@RequestMapping("/api/trial")
@CrossOrigin(origins = "*")
public class TrialBookingController {

    @Autowired
    private TrialBookingRepository repository;

    // Save Trial Booking
    @PostMapping
    public TrialBooking saveBooking(@RequestBody TrialBooking booking) {
        return repository.save(booking);
    }

    // Get All Trial Bookings
    @GetMapping
    public List<TrialBooking> getAllBookings() {
        return repository.findAll();
    }

    // Delete Booking by ID
    @DeleteMapping("/{id}")
    public void deleteBooking(@PathVariable Integer id) {
        repository.deleteById(id);
    }
}