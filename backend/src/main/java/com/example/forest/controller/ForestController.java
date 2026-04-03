
package com.example.forest.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import com.example.forest.repository.ForestRepository;
import com.example.forest.model.Forest;

@RestController
@RequestMapping("/api/forests")
@CrossOrigin
public class ForestController {

    @Autowired
    private ForestRepository repo;

    @GetMapping
    public List<Forest> getAll() {
        return repo.findAll();
    }

    @PostMapping
    public Forest add(@RequestBody Forest f) {
        return repo.save(f);
    }
}
