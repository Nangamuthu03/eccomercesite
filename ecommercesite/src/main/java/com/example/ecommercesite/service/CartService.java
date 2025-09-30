package com.example.ecommercesite.service;

import com.example.ecommercesite.model.Cart;
import com.example.ecommercesite.repository.CartRepository;
import com.example.ecommercesite.repository.ProductRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.ecommercesite.dto.CartItemResponse;
import com.example.ecommercesite.model.Product;

import java.util.ArrayList;
import java.util.List;
import java.util.Base64;

@Service
public class CartService {
    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private ProductRepository productRepository;

    public Cart addToCart(Cart cart) {
        Product product = productRepository.findById(cart.getProduct().getId()).orElse(null);
        if (product != null) {
            // Just store quantity from frontend
            cart.setProduct(product);
        }
        return cartRepository.save(cart);
    }

    public List<Cart> getCartItemsByUserId(Long userId) {
        return cartRepository.findByUserId(userId);
    }

    public void removeCartItem(Long cartId) {
        cartRepository.deleteById(cartId);
    }

    
    

    

    
    public List<CartItemResponse> getCartDetailsByUserId(Long userId) {
        List<Cart> cartItems = cartRepository.findByUserId(userId);
        List<CartItemResponse> responseList = new ArrayList<>();

        for (Cart cart : cartItems) {
            CartItemResponse response = new CartItemResponse();
            response.setCartId(cart.getId()); // ✅ actual cart row id
            response.setProductId(cart.getProduct().getId());
            response.setProductName(cart.getProduct().getName());
            response.setPrice(cart.getProduct().getPrice());
            response.setQuantity(cart.getQuantity());

            // Handle image (if stored as byte[] or Base64)
            if (cart.getProduct().getImage() != null) {
                String base64Image = Base64.getEncoder().encodeToString(cart.getProduct().getImage());
                response.setImageBase64(base64Image);
            }

            responseList.add(response);
        }

        return responseList;
    }

    }


