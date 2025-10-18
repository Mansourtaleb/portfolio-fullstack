package com.mmt.portfolio.services;

import com.mmt.portfolio.models.Project;
import com.mmt.portfolio.repositories.ProjectRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectService {
    private final ProjectRepository repo;
    public ProjectService(ProjectRepository repo) { this.repo = repo; }

    public List<Project> all() { return repo.findAll(); }
    public Project bySlug(String slug) { return repo.findBySlug(slug); }
}
