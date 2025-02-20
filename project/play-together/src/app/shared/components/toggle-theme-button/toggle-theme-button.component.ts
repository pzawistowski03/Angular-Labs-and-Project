import { Component, OnInit } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ThemeService } from '../../../services/theme/theme.service';

@Component({
  selector: 'app-toggle-theme-button',
  imports: [TranslatePipe],
  templateUrl: './toggle-theme-button.component.html',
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
