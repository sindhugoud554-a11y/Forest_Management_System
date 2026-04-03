package com.example.forest.controller;

import com.example.forest.repository.ForestRepository;
import com.example.forest.repository.AnimalRepository;
import com.example.forest.repository.IncidentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@CrossOrigin
@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    private ForestRepository forestRepository;

    @Autowired
    private AnimalRepository animalRepository;

    @Autowired
    private IncidentRepository incidentRepository;

    @GetMapping("/stats")
    public Map<String, Long> getStats() {
        Map<String, Long> stats = new HashMap<>();
        stats.put("forests", forestRepository.count());
        stats.put("animals", animalRepository.count());
        stats.put("incidents", incidentRepository.count());
        return stats;
    }
}
