package com.example.ecommercesite.service;

import com.example.ecommercesite.model.User;
import com.example.ecommercesite.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepository;

    public User registerUser(User user) {
        return userRepository.save(user);
    }

    public User login(String email, String password) {
        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            if (user.getPassword().equals(password)) {
                return user;
            }
            if (user.getRole().equals("ADMIN")) {
                if (!email.equals("admin@example.com") || !password.equals("admin123")) {
                    throw new RuntimeException("Unauthorized admin login attempt");
                }
            }
        }
        return null;
    }

    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }
}
