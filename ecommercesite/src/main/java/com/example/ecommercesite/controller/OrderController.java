package com.example.ecommercesite.controller;

import com.example.ecommercesite.dto.OrderRequest;
import com.example.ecommercesite.model.Order;
import com.example.ecommercesite.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {
    @Autowired
    private OrderService orderService;
    
    @PostMapping("/place")
    public String placeOrder(@RequestBody OrderRequest request) {
        return orderService.placeOrder(
            request.getUserId(),
            request.getProductId(),
            request.getQuantity()
        );
    }

    @PostMapping("/place-direct")
    public String placeDirectOrder(@RequestBody OrderRequest request) {
        return orderService.placeOrder(request.getUserId(), request.getProductId(), request.getQuantity());
    }


    
    @GetMapping("/user/{userId}")
    public List<Order> getUserOrders(@PathVariable Long userId) {
        return orderService.getOrdersByUserId(userId);
    }

}
