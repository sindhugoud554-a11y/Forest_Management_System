package com.example.forest.controller;

import com.example.forest.model.Animal;
import com.example.forest.repository.AnimalRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin
@RestController
@RequestMapping("/api/animals")
public class AnimalController {

    @Autowired
    private AnimalRepository repository;

    @GetMapping
    public List<Animal> getAll() {
        return repository.findAll();
    }

    @PostMapping
    public Animal create(@RequestBody Animal animal) {
        return repository.save(animal);
    }
}
