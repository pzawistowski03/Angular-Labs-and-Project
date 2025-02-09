import { Component, OnInit } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { flagPl, flagUs } from '@ng-icons/flag-icons';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'app-toggle-language-button',
  imports: [NgIcon],
  templateUrl: './toggle-language-button.component.html',
  styleUrl: './toggle-language-button.component.scss',
  viewProviders: [provideIcons({ flagPl, flagUs })],
})
export class ToggleLanguageButtonComponent implements OnInit {
  protected currentLang: string = '';
  public constructor(private translate: TranslateService) {}
  public ngOnInit(): void {
    this.currentLang = localStorage.getItem('lang')!;
  }

  protected toggleLanguage(): void {
    this.currentLang = this.currentLang === 'en' ? 'pl' : 'en';
    localStorage.setItem('lang', this.currentLang);
    this.translate.use(this.currentLang);
  }
}
