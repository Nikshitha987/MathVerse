package com.ImproveMath.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ImproveMath.backend.model.Review;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    List<Review> findByStatus(String status);

}