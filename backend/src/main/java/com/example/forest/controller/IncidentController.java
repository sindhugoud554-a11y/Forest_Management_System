package com.example.forest.controller;

import com.example.forest.model.Incident;
import com.example.forest.repository.IncidentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin
@RestController
@RequestMapping("/api/incidents")
public class IncidentController {

    @Autowired
    private IncidentRepository repository;

    @GetMapping
    public List<Incident> getAll() {
        return repository.findAll();
    }

    @PostMapping
    public Incident create(@RequestBody Incident incident) {
        return repository.save(incident);
    }
}
