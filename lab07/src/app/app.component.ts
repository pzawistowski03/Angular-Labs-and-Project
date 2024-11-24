import { Component, ElementRef, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ClockComponent } from './clock/clock.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ClockComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'lab07';
  showClock = true;
  format: '12' | '24' = '12';
  lastTime = ""

  @ViewChild(ClockComponent) clock!: ClockComponent

  protected handleChangeFormat(): void {
    this.format = this.format === '12' ? '24' : '12'
  }

  handleAdd(): void {
    this.showClock = true
  }

  handleRemove(): void {
    if(this.clock) {
      this.lastTime = this.clock.time;
    }
    this.showClock = false;
  }
}
