import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({providedIn: 'root'})
export class RecruiterModeService {
  private key = 'recruiterMode';
  private state$ = new BehaviorSubject<boolean>(localStorage.getItem(this.key) === '1');
  value$ = this.state$.asObservable();
  toggle() {
    const next = !this.state$.value;
    this.state$.next(next);
    localStorage.setItem(this.key, next ? '1' : '0');
  }
  get value() { return this.state$.value; }
}
