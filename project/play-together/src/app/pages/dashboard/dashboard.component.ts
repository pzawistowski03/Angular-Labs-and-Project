import { Component } from '@angular/core';
import { PostListComponent } from './components/post-list/post-list.component';

@Component({
  selector: 'app-dashboard',
  imports: [PostListComponent],
  templateUrl: './dashboard.component.html',
  styles: [
    `
      :host {
        flex: 1;
      }
    `,
  ],
})
export class DashboardComponent {}
