import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { ApiService, ProjectPayload } from '../../core/services/api.service';
import { Project } from '../../core/models/project.model';

@Component({
  standalone: true,
  selector: 'app-admin',
  imports: [ReactiveFormsModule, NgFor, NgIf],
  template: `
    <h2 class="text-2xl font-bold mb-4">Admin — Projects</h2>

    <div class="grid md:grid-cols-2 gap-8">
      <!-- List -->
      <section>
        <h3 class="font-semibold mb-2">Existing projects</h3>
        <div class="space-y-2">
          <div *ngFor="let p of projects" class="border rounded p-3 flex items-start justify-between gap-3">
            <div>
              <div class="font-semibold">{{ p.title.fr || p.title.en }}</div>
              <div class="text-xs opacity-70">{{ p.slug }}</div>
              <div class="text-xs mt-1 flex gap-1 flex-wrap">
                <span *ngFor="let s of p.stack" class="px-2 py-0.5 bg-black/5 dark:bg-white/10 rounded">{{s}}</span>
              </div>
            </div>
            <div class="flex gap-2">
              <button class="px-2 py-1 border rounded" (click)="edit(p)">Edit</button>
              <button class="px-2 py-1 border rounded text-red-600" (click)="remove(p)">Delete</button>
            </div>
          </div>
        </div>
      </section>

      <!-- Form -->
      <section>
        <h3 class="font-semibold mb-2">{{ editSlug ? 'Edit project' : 'Create project' }}</h3>
        <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-2">
          <input class="w-full border rounded px-3 py-2" placeholder="slug" formControlName="slug">
          <input class="w-full border rounded px-3 py-2" placeholder="titleFr" formControlName="titleFr">
          <input class="w-full border rounded px-3 py-2" placeholder="titleEn" formControlName="titleEn">
          <textarea class="w-full border rounded px-3 py-2" rows="3" placeholder="descriptionFr" formControlName="descriptionFr"></textarea>
          <textarea class="w-full border rounded px-3 py-2" rows="3" placeholder="descriptionEn" formControlName="descriptionEn"></textarea>
          <input class="w-full border rounded px-3 py-2" placeholder="stack (comma separated)" formControlName="stackCsv">
          <input class="w-full border rounded px-3 py-2" placeholder="repoUrl" formControlName="repoUrl">
          <input class="w-full border rounded px-3 py-2" placeholder="demoUrl" formControlName="demoUrl">
          <input class="w-full border rounded px-3 py-2" placeholder="coverUrl" formControlName="coverUrl">
          <label class="flex items-center gap-2 text-sm"><input type="checkbox" formControlName="featured"> Featured</label>

          <div class="flex gap-2">
            <button class="px-4 py-2 rounded bg-black text-white dark:bg-white dark:text-black" [disabled]="form.invalid">
              {{ editSlug ? 'Update' : 'Create' }}
            </button>
            <button type="button" class="px-4 py-2 rounded border" (click)="reset()">Reset</button>
          </div>
          <div *ngIf="errorMsg" class="text-red-600 text-sm">{{ errorMsg }}</div>
          <div *ngIf="okMsg" class="text-green-600 text-sm">{{ okMsg }}</div>
        </form>
      </section>
    </div>
  `
})
export class AdminComponent implements OnInit {
  projects: Project[] = [];
  editSlug: string | null = null;
  errorMsg = ''; okMsg = '';
  form!: FormGroup;

  constructor(private fb: FormBuilder, private api: ApiService) {
    this.form = this.fb.group({
      slug: ['', [Validators.required, Validators.maxLength(120)]],
      titleFr: ['', [Validators.required, Validators.maxLength(120)]],
      titleEn: ['', [Validators.required, Validators.maxLength(120)]],
      descriptionFr: ['', [Validators.required, Validators.maxLength(3000)]],
      descriptionEn: ['', [Validators.required, Validators.maxLength(3000)]],
      stackCsv: [''],
      repoUrl: [''],
      demoUrl: [''],
      coverUrl: [''],
      featured: [false]
    });
  }

  ngOnInit(): void { this.reload(); }

  private payload(): ProjectPayload {
    const v = this.form.value as any;
    return {
      slug: v.slug,
      titleFr: v.titleFr,
      titleEn: v.titleEn,
      descriptionFr: v.descriptionFr,
      descriptionEn: v.descriptionEn,
      stack: (v.stackCsv || '').split(',').map((s: string) => s.trim()).filter(Boolean),
      repoUrl: v.repoUrl || undefined,
      demoUrl: v.demoUrl || undefined,
      coverUrl: v.coverUrl || undefined,
      featured: !!v.featured
    };
  }

  submit() {
    this.errorMsg = ''; this.okMsg = '';
    const payload = this.payload();
    const obs = this.editSlug
      ? this.api.updateProjectBySlug(this.editSlug, payload)
      : this.api.createProject(payload);

    obs.subscribe({
      next: _ => { this.okMsg = this.editSlug ? 'Project updated' : 'Project created'; this.reset(); this.reload(); },
      error: err => { this.errorMsg = err?.error?.message || 'Error'; }
    });
  }

  edit(p: Project) {
    this.editSlug = p.slug;
    this.form.patchValue({
      slug: p.slug,
      titleFr: p.title.fr,
      titleEn: p.title.en,
      descriptionFr: p.description.fr,
      descriptionEn: p.description.en,
      stackCsv: (p.stack || []).join(', '),
      repoUrl: p.repoUrl || '',
      demoUrl: p.demoUrl || '',
      coverUrl: p.coverUrl || '',
      featured: !!p.featured
    });
  }

  remove(p: Project) {
    if (!confirm(`Delete project "${p.title.fr || p.title.en}" ?`)) return;
    this.api.deleteProjectBySlug(p.slug).subscribe({
      next: _ => this.reload(),
      error: err => { this.errorMsg = err?.error?.message || 'Delete failed'; }
    });
  }

  reset(){ this.editSlug = null; this.form.reset({ featured: false }); }
  reload(){ this.api.getProjects().subscribe(p => this.projects = p); }
}
