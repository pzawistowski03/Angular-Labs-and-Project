import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { initFlowbite } from 'flowbite';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  protected title = 'PlayTogether';

  public constructor(private translate: TranslateService) {
    // this.translate.use('pl');
    this.translate.setDefaultLang('pl');
  }

  public ngOnInit(): void {
    initFlowbite();
  }
}
