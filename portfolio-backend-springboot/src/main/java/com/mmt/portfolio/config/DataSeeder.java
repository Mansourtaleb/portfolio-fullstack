package com.mmt.portfolio.config;

import com.mmt.portfolio.models.Profile;
import com.mmt.portfolio.models.Project;
import com.mmt.portfolio.repositories.ProfileRepository;
import com.mmt.portfolio.repositories.ProjectRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Map;
import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seed(ProfileRepository profileRepo, ProjectRepository projectRepo) {
        return args -> {
            if (profileRepo.count() == 0) {
                Profile p = new Profile();
                p.setName("Mohamed Mansour Taleb");
                p.setRole("Développeur Full-Stack Java / Angular");
                p.setSummary(Map.of(
                        "fr", "Étudiant ingénieur à ESPRIT (5e année). Je conçois des applications performantes et élégantes.",
                        "en", "Final-year engineering student at ESPRIT. I build fast and elegant applications."
                ));
                p.setLocation("Tunis, Tunisie");
                Profile.Links links = new Profile.Links();
                links.github = "https://github.com/your-github";
                links.linkedin = "https://www.linkedin.com/in/your-linkedin";
                links.email = "you@example.com";
                links.cvUrl = "#";
                p.setLinks(links);
                profileRepo.save(p);
            }

            if (projectRepo.count() == 0) {
                Project a = new Project();
                a.setSlug("case-study-saas-demo");
                a.setTitle(Map.of("fr", "Case Study : SaaS Demo", "en", "Case Study: SaaS Demo"));
                a.setDescription(Map.of(
                        "fr", "Application démonstration Spring Boot + Angular + MongoDB (auth, CRUD, dashboard).",
                        "en", "Demo app using Spring Boot + Angular + MongoDB (auth, CRUD, dashboard)."
                ));
                a.setStack(List.of("Spring Boot","Angular","MongoDB","JWT","Docker"));
                a.setRepoUrl("https://github.com/your/repo");
                a.setDemoUrl("#");
                a.setFeatured(true);

                Project b = new Project();
                b.setSlug("github-dev-dashboard");
                b.setTitle(Map.of("fr","GitHub Dev Dashboard","en","GitHub Dev Dashboard"));
                b.setDescription(Map.of(
                        "fr","Data-viz Angular avec GitHub API (commits/repos).",
                        "en","Angular data-viz using GitHub API."
                ));
                b.setStack(List.of("Angular","Chart.js","RxJS"));

                projectRepo.saveAll(List.of(a, b));
            }
        };
    }
}
