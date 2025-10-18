package com.mmt.portfolio.repositories;

import com.mmt.portfolio.models.Project;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ProjectRepository extends MongoRepository<Project, String> {
    Project findBySlug(String slug);
}
