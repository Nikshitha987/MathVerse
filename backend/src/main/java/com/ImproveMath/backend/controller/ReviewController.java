package com.ImproveMath.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ImproveMath.backend.model.Review;
import com.ImproveMath.backend.repository.ReviewRepository;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "*")
public class ReviewController {

    @Autowired
    private ReviewRepository repository;

    @PostMapping
    public Review saveReview(@RequestBody Review review) {

        review.setStatus("Pending");

        return repository.save(review);

    }

    @GetMapping
    public List<Review> getApprovedReviews() {

        return repository.findByStatus("Approved");

    }
    @GetMapping("/admin/reviews")
public List<Review> getPendingReviews() {

    return repository.findByStatus("Pending");

}

@PutMapping("/admin/reviews/{id}")
public Review approveReview(@PathVariable Long id) {

    Review review = repository.findById(id).orElseThrow();

    review.setStatus("Approved");

    return repository.save(review);

}

}
