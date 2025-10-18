package com.mmt.portfolio.controllers;

import com.mmt.portfolio.models.Profile;
import com.mmt.portfolio.services.ProfileService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {
    private final ProfileService service;
    public ProfileController(ProfileService service) { this.service = service; }

    @GetMapping
    public Profile get() { return service.get(); }
}
