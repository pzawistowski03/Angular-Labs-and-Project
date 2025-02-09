import { Component, OnInit } from '@angular/core';
import { CurrentUserService } from '../services/current-user.service';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [],
  templateUrl: './alert.component.html',
  styleUrl: './alert.component.scss'
})
export class AlertComponent implements OnInit {
  showAlert = false;

  constructor(private currentUserService: CurrentUserService) {}

  ngOnInit() {
    this.currentUserService.user$.subscribe(() => {
      this.showAlert = true;
      setTimeout(() => (this.showAlert = false), 5000);
    });
  }
}
