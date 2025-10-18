import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private key = 'lang';
  constructor(private t: TranslateService) {}
  init() {
    const saved = localStorage.getItem(this.key);
    const browser = this.t.getBrowserLang();
    const lang = (saved || (browser === 'fr' ? 'fr' : 'en')) as 'fr'|'en';
    this.set(lang);
  }
  set(lang: 'fr'|'en') { this.t.use(lang); localStorage.setItem(this.key, lang); }
  current(): 'fr'|'en' { return (localStorage.getItem(this.key) as 'fr'|'en') || 'fr'; }
}
