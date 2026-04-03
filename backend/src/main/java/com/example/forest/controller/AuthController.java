package com.example.forest.controller;

import org.springframework.web.bind.annotation.*;

@CrossOrigin
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @PostMapping("/login")
    public String login(@RequestBody String user) {
        return "{\"token\": \"dummy-token\"}";
    }
}