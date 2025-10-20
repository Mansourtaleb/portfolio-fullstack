package com.mmt.portfolio.dtos;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.List;

public class ProjectRequest {
    @NotBlank @Size(max=120)
    public String slug;

    @NotBlank @Size(max=120)
    public String titleFr;

    @NotBlank @Size(max=120)
    public String titleEn;

    @NotBlank @Size(max=3000)
    public String descriptionFr;

    @NotBlank @Size(max=3000)
    public String descriptionEn;

    public List<String> stack;
    public String repoUrl;
    public String demoUrl;
    public String coverUrl;
    public boolean featured;
}
