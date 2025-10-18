import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { ApiService } from '../../core/services/api.service';
import { Project } from '../../core/models/project.model';

@Component({
  standalone: true,
  selector: 'app-projects',
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit {
  projects: Project[] = [];
  query = '';
  constructor(private api: ApiService) {}
  ngOnInit(): void { this.api.getProjects().subscribe(p => this.projects = p); }
  get filtered() {
    const q = this.query.trim().toLowerCase();
    return q ? this.projects.filter(p => (p.title.fr+p.title.en+p.slug).toLowerCase().includes(q)) : this.projects;
  }
}
