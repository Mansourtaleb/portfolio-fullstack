package com.mmt.portfolio.controllers;

import com.mmt.portfolio.dtos.ProjectRequest;
import com.mmt.portfolio.models.Project;
import com.mmt.portfolio.services.ProjectService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {
    private final ProjectService svc;
    public ProjectController(ProjectService svc){ this.svc = svc; }

    @GetMapping
    public List<Project> all(){ return svc.all(); }

    // ----- by id (on garde)
    @GetMapping("/{id}")
    public Project one(@PathVariable("id") String id){ return svc.byId(id); }

    @PutMapping("/{id}")
    public Project update(@PathVariable("id") String id, @Valid @RequestBody ProjectRequest req){
        return svc.updateById(id, req);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") String id){ svc.deleteById(id); }

    @GetMapping("/slug/{slug}")
    public Project bySlug(@PathVariable("slug") String slug){ return svc.bySlug(slug); }

    @PutMapping("/slug/{slug}")
    public Project updateBySlug(@PathVariable("slug") String slug, @Valid @RequestBody ProjectRequest req){
        return svc.updateBySlug(slug, req);
    }

    @DeleteMapping("/slug/{slug}")
    public void deleteBySlug(@PathVariable("slug") String slug){ svc.deleteBySlug(slug); }


}
