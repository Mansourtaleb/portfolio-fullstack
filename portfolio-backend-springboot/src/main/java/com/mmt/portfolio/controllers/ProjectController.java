package com.mmt.portfolio.controllers;

import com.mmt.portfolio.models.Project;
import com.mmt.portfolio.services.ProjectService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {
    private final ProjectService service;
    public ProjectController(ProjectService service) { this.service = service; }

    @GetMapping
    public List<Project> all() { return service.all(); }

    @GetMapping("/{slug}")
    public Project one(@PathVariable String slug) { return service.bySlug(slug); }
}
