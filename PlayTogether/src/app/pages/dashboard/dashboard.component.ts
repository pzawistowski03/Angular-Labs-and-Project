import { Component } from '@angular/core';
import { PostListComponent } from './components/post-list/post-list.component';
import { CardComponent } from '../../shared/components/card/card.component';

@Component({
  selector: 'app-dashboard',
  imports: [PostListComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  styles: [
    `
      :host {
        flex: 1;
      }
    `,
  ],
})
export class DashboardComponent {}
