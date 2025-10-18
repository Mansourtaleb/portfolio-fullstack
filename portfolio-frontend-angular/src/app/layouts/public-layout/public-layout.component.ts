import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgIf, AsyncPipe } from '@angular/common';
import { ThemeService } from '../../core/services/theme.service';
import { LanguageService } from '../../core/services/language.service';
import { RecruiterModeService } from '../../core/services/recruiter-mode.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgIf, AsyncPipe],
  templateUrl: './public-layout.component.html',
  styleUrls: ['./public-layout.component.css']
})
export class PublicLayoutComponent implements OnInit {
  recruiter$!: Observable<boolean>;
  year = new Date().getFullYear();

  constructor(
    public theme: ThemeService,
    public lang: LanguageService,
    public recruiter: RecruiterModeService
  ) {}

  ngOnInit(): void {
    this.theme.init();
    this.lang.init();
    this.recruiter$ = this.recruiter.value$; // <-- après injection
  }

  setLang(l: 'fr'|'en'){ this.lang.set(l); }
}
