package com.example.ecommercesite.repository;

import com.example.ecommercesite.model.Product;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {

	Optional<Product> findById(Product product);
}
