import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private key = 'theme';
  private root = document.documentElement;
  init() {
    const saved = localStorage.getItem(this.key) || 'light';
    this.setTheme(saved as 'light'|'dark');
  }
  toggle() {
    const next = this.root.classList.contains('dark') ? 'light' : 'dark';
    this.setTheme(next as 'light'|'dark');
  }
  setTheme(mode: 'light'|'dark') {
    this.root.classList.toggle('dark', mode === 'dark');
    localStorage.setItem(this.key, mode);
  }
  current(): 'light'|'dark' { return this.root.classList.contains('dark') ? 'dark' : 'light'; }
}
