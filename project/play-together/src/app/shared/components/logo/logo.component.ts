import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { ionGameControllerOutline } from '@ng-icons/ionicons';
@Component({
  selector: 'app-logo',
  imports: [NgIcon, RouterLink],
  templateUrl: './logo.component.html',
  styleUrl: './logo.component.scss',
  viewProviders: [provideIcons({ ionGameControllerOutline })],
})
export class LogoComponent {}
