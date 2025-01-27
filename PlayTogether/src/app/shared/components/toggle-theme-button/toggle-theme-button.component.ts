import { Component, OnInit } from '@angular/core';
import { ThemeService } from '../../../services/theme/theme.service';

@Component({
  selector: 'app-toggle-theme-button',
  imports: [],
  templateUrl: './toggle-theme-button.component.html',
  styleUrl: './toggle-theme-button.component.scss',
})
export class ToggleThemeButtonComponent implements OnInit {
  protected isDarkMode: boolean = false;
  public constructor(private themeService: ThemeService) {}

  public ngOnInit(): void {
    this.isDarkMode = this.themeService.theme;
  }

  protected toggleTheme(): void {
    this.themeService.toggleTheme();
    this.isDarkMode = this.themeService.theme;
  }
}
