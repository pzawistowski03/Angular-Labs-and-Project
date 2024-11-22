import { DatePipe } from '@angular/common';
import { Component, Input, OnDestroy, OnInit } from '@angular/core';


@Component({
  selector: 'app-clock',
  standalone: true,
  imports: [],
  templateUrl: './clock.component.html',
  styleUrl: './clock.component.scss'
})
export class ClockComponent implements OnInit, OnDestroy {
  @Input({ required: true }) public format!: '12' | '24';
  protected time: string = "";
  private interval: any;
  private isRunning: boolean = true;

  constructor(private datePipe: DatePipe) {}
  
  private update(): void {
    const now = new Date();

    if (this.format === '24') {
      this.time = this.datePipe.transform(now, 'HH:mm:ss')!;
    } else if (this.format === '12') {
      this.time = this.datePipe.transform(now, 'hh:mm:ss a')!;
    }
  }

  ngOnDestroy(): void {
    clearInterval(this.interval)
  }


  ngOnInit(): void {
    this.update();
    this.startTimer();
  }

  private startTimer(): void {
    this.interval = setInterval(() => {
      if (this.isRunning) {
        this.update();
      }
    }, 1000);
  }

  protected handleStop(): void {
    if (this.isRunning) {
      this.isRunning = false;
      clearInterval(this.interval);
    }
  }

  protected handleStart(): void {
    if (!this.isRunning) {
      this.isRunning = true;
      this.startTimer();
    }
  }
}
