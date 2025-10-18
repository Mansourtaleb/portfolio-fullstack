package com.mmt.portfolio.services;

import com.mmt.portfolio.models.Profile;
import com.mmt.portfolio.repositories.ProfileRepository;
import org.springframework.stereotype.Service;

@Service
public class ProfileService {
    private final ProfileRepository repo;
    public ProfileService(ProfileRepository repo) { this.repo = repo; }

    public Profile get() {
        return repo.findAll().stream().findFirst().orElse(null);
    }
}
