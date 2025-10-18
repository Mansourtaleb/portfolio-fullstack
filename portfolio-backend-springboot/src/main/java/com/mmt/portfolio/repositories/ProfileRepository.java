package com.mmt.portfolio.repositories;

import com.mmt.portfolio.models.Profile;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ProfileRepository extends MongoRepository<Profile, String> {}
