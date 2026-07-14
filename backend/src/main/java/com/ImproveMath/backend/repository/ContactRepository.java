package com.ImproveMath.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ImproveMath.backend.model.Contact;

@Repository
public interface ContactRepository extends JpaRepository<Contact, Long> {

}