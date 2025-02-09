import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  public constructor() {
    this.applySavedTheme();
  }

  public get theme(): boolean {
    return !!localStorage.getItem('theme');
  }

  public applySavedTheme(): void {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }

  public toggleTheme(): void {
    document.body.classList.toggle('dark');
    if (document.body.classList.contains('dark')) {
      localStorage.setItem('theme', 'dark');
    } else {
      localStorage.setItem('theme', '');
    }
  }
}
