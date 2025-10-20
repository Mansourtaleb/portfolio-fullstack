package com.mmt.portfolio.services;

import com.mmt.portfolio.dtos.ProjectRequest;
import com.mmt.portfolio.exceptions.BadRequestException;
import com.mmt.portfolio.exceptions.NotFoundException;
import com.mmt.portfolio.models.Project;
import com.mmt.portfolio.repositories.ProjectRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class ProjectService {
    private final ProjectRepository repo;
    public ProjectService(ProjectRepository repo){ this.repo=repo; }

    public List<Project> all(){ return repo.findAll(); }

    public Project byId(String id){
        return repo.findById(id).orElseThrow(() -> new NotFoundException("Project not found: " + id));
    }

    public Project bySlug(String slug){
        return repo.findBySlug(slug).orElseThrow(() -> new NotFoundException("Project not found for slug: " + slug));
    }

    public Project create(ProjectRequest req){
        if (repo.existsBySlug(req.slug)) throw new BadRequestException("Slug already exists");
        Project p = new Project();
        copy(req, p);
        return repo.save(p);
    }

    public Project updateById(String id, ProjectRequest req){
        Project p = byId(id);
        if (!p.getSlug().equals(req.slug) && repo.existsBySlug(req.slug))
            throw new BadRequestException("Slug already exists");
        copy(req, p);
        return repo.save(p);
    }

    // 🔹 nouveaux helpers par slug
    public Project updateBySlug(String slug, ProjectRequest req){
        Project p = bySlug(slug);
        if (!p.getSlug().equals(req.slug) && repo.existsBySlug(req.slug))
            throw new BadRequestException("Slug already exists");
        copy(req, p);
        return repo.save(p);
    }

    public void deleteById(String id){
        if (!repo.existsById(id)) throw new NotFoundException("Project not found: " + id);
        repo.deleteById(id);
    }

    public void deleteBySlug(String slug){
        Project p = bySlug(slug);
        repo.delete(p);
    }

    private void copy(ProjectRequest r, Project p){
        p.setSlug(r.slug);
        p.setTitle(Map.of("fr", r.titleFr, "en", r.titleEn));
        p.setDescription(Map.of("fr", r.descriptionFr, "en", r.descriptionEn));
        p.setStack(r.stack);
        p.setRepoUrl(r.repoUrl);
        p.setDemoUrl(r.demoUrl);
        p.setCoverUrl(r.coverUrl);
        p.setFeatured(r.featured);
    }
}
