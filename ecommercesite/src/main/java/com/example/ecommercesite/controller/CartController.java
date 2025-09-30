package com.example.ecommercesite.controller;

import com.example.ecommercesite.dto.CartItemResponse;
import com.example.ecommercesite.model.Cart;
import com.example.ecommercesite.repository.CartRepository;
import com.example.ecommercesite.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "*")
public class CartController {
    @Autowired
    private CartService cartService;
    
    @Autowired
    private CartRepository cartRepository;

    @PostMapping("/add")
    public Cart addToCart(@RequestBody Cart cart) {
        return cartService.addToCart(cart);
    }
    
    @GetMapping("/{userId}")
    public List<CartItemResponse> getCartByUser(@PathVariable Long userId) {
        return cartService.getCartDetailsByUserId(userId);
    }


    @DeleteMapping("/remove/{cartId}")
    public void removeFromCart(@PathVariable Long cartId) {
        cartService.removeCartItem(cartId);
    }
    @PutMapping("/update/{cartId}")
    public ResponseEntity<Cart> updateCartQuantity(@PathVariable Long cartId, @RequestBody Map<String, Integer> request) {
        int newQuantity = request.get("quantity");
        Cart cart = cartRepository.findById(cartId).orElseThrow();
        cart.setQuantity(newQuantity);
        cartRepository.save(cart);
        return ResponseEntity.ok(cart);
    }

}
