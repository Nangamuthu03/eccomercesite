package com.example.ecommercesite.dto;

import jakarta.persistence.Column;
import jakarta.persistence.Lob;

public class CartItemResponse {
	private Long cartId;
	private Long productId;
    private String productName;
    private double price;
    private int quantity;
    private String imageBase64; 
    

    public CartItemResponse(Long productId, String productName, double price, int quantity, String imageBase64) {
    	this.productId = productId;
        this.productName = productName;
        this.price = price;
        this.quantity = quantity;
        this.imageBase64 = imageBase64;
    }

    // Getters & Setters
    public Long getCartId() {
		return cartId;
	}

	public void setCartId(Long cartId) {
		this.cartId = cartId;
	}
    
    public String getProductName() {
        return productName;
    }

	public void setProductName(String productName) {
        this.productName = productName;
    }

    public double getPrice() {
        return price;
    }
    public void setPrice(double price) {
        this.price = price;
    }

    public int getQuantity() {
        return quantity;
    }
    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public String getImageBase64() {
        return imageBase64;
    }
    public void setImageBase64(String imageBase64) {
        this.imageBase64 = imageBase64;
    }
    
	public Long getProductId() {
		return productId;
	}

	public void setProductId(Long productId) {
		this.productId = productId;
	}

	public CartItemResponse() {
    	
    }

	public CartItemResponse(String name, Double price2, byte[] image, int quantity2) {
		
	}
}
