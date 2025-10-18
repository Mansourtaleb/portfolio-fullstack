import { Component, OnInit } from '@angular/core';
import { NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ApiService } from '../../core/services/api.service';
import { Profile } from '../../core/models/profile.model';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [NgIf, RouterLink, TranslateModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  profile?: Profile;
  constructor(private api: ApiService, public t: TranslateService) {}
  ngOnInit(): void { this.api.getProfile().subscribe(p => this.profile = p); }
}
