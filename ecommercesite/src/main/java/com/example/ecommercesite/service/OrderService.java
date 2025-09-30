package com.example.ecommercesite.service;

import com.example.ecommercesite.model.Order;
import com.example.ecommercesite.model.Product;
import com.example.ecommercesite.repository.OrderRepository;
import com.example.ecommercesite.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class OrderService {
    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private ProductRepository productRepository;
    

    public String placeOrder(Long userId, Long productId, int quantity) {

    	Product product = productRepository.findById(productId).orElseThrow();
        if (product == null) return "Product not found";

        if (product.getQuantity() < quantity) return "Insufficient stock";

        // reduce stock
        product.setQuantity(product.getQuantity() - quantity);
        productRepository.save(product);

        Order order = new Order();
        order.setUserId(userId);
        order.setProductId(productId);
        order.setQuantity(quantity);
        order.setPrice(product.getPrice() * quantity);
        order.setProductName(product.getName());
        order.setOrderDate(LocalDateTime.now());
        order.setDeliveryDate(LocalDateTime.now().plusDays(3));
        order.setStatus("Ongoing");

        orderRepository.save(order);
        return "Order placed successfully!";
    }



    public List<Order> getOrdersByUserId(Long userId) {
        List<Order> orders = orderRepository.findByUserId(userId);
        LocalDateTime now = LocalDateTime.now();

        for (Order order : orders) {
            if (order.getDeliveryDate() != null && now.isAfter(order.getDeliveryDate())) {
                if (!"Delivered".equals(order.getStatus())) {
                    order.setStatus("Delivered");
                    orderRepository.save(order);
                }
            }
        }

        return orders;
    }


}
