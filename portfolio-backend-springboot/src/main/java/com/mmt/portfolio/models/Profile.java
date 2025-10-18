package com.mmt.portfolio.models;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.Map;

@Document("profile")
public class Profile {
    @Id
    private String id;
    private String name;
    private String role;
    private Map<String,String> summary; // { fr, en }
    private String location;
    private Links links;

    public static class Links {
        public String github;
        public String linkedin;
        public String email;
        public String calendly;
        public String cvUrl;
    }

    // Getters/Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public Map<String, String> getSummary() { return summary; }
    public void setSummary(Map<String, String> summary) { this.summary = summary; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public Links getLinks() { return links; }
    public void setLinks(Links links) { this.links = links; }
}
