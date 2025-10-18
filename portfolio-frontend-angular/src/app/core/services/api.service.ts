import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Profile } from '../models/profile.model';
import { Project } from '../models/project.model';
import {environment} from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.apiUrl;
  constructor(private http: HttpClient) {}
  getProfile(): Observable<Profile> { return this.http.get<Profile>(`${this.base}/api/profile`); }
  getProjects(): Observable<Project[]> { return this.http.get<Project[]>(`${this.base}/api/projects`); }
}
