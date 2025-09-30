package com.example.ecommercesite.controller;

import com.example.ecommercesite.model.User;
import com.example.ecommercesite.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {
    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return userService.registerUser(user);
    }

    @PostMapping("/login")
    public User login(@RequestBody User loginData) {
        return userService.login(loginData.getEmail(), loginData.getPassword());
    }
}
