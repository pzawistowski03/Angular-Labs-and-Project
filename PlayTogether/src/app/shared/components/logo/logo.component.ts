import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { ionGameControllerOutline } from '@ng-icons/ionicons';
@Component({
  selector: 'app-logo',
  standalone: true,
  imports: [NgIcon],
  templateUrl: './logo.component.html',
  styleUrl: './logo.component.scss',
  viewProviders: [provideIcons({ ionGameControllerOutline })],
})
export class LogoComponent {}
