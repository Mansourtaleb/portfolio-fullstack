package com.mmt.portfolio.repositories;

import com.mmt.portfolio.models.Project;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface ProjectRepository extends MongoRepository<Project, String> {
    Optional<Project> findBySlug(String slug);
    boolean existsBySlug(String slug);
}
