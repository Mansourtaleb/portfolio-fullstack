import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Profile } from '../models/profile.model';
import { Project } from '../models/project.model';
import {environment} from '../../../environments/environment';
export interface ProjectPayload {
  slug: string;
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  stack: string[];
  repoUrl?: string;
  demoUrl?: string;
  coverUrl?: string;
  featured?: boolean;
}
@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.apiUrl;
  constructor(private http: HttpClient) {}
  getProfile(): Observable<Profile> { return this.http.get<Profile>(`${this.base}/api/profile`); }
  getProjects(): Observable<Project[]> { return this.http.get<Project[]>(`${this.base}/api/projects`); }
  getProject(id: string) { return this.http.get<Project>(`${this.base}/api/projects/${id}`); }

  createProject(payload: ProjectPayload) {
    return this.http.post<Project>(`${this.base}/api/projects`, payload);
  }
  updateProject(id: string, payload: ProjectPayload) {
    return this.http.put<Project>(`${this.base}/api/projects/${id}`, payload);
  }
  deleteProject(id: string) {
    return this.http.delete<void>(`${this.base}/api/projects/${id}`);
  }
  // endpoints by slug
  getProjectBySlug(slug: string) { return this.http.get<Project>(`${this.base}/api/projects/slug/${slug}`); }
  updateProjectBySlug(slug: string, payload: ProjectPayload) {
    return this.http.put<Project>(`${this.base}/api/projects/slug/${slug}`, payload);
  }
  deleteProjectBySlug(slug: string) {
    return this.http.delete<void>(`${this.base}/api/projects/slug/${slug}`);
  }


}
