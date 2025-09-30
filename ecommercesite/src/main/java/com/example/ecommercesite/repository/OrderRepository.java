package com.example.ecommercesite.repository;

import com.example.ecommercesite.model.Order;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
//    List<Order> findByUser(User user);

	List<Order> findByUserId(Long userId);
}
