import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  protected title = 'PlayTogether';

  public constructor(private translate: TranslateService) {}

  public ngOnInit(): void {
    this.translate.onLangChange.subscribe(({ lang }) => {
      document.documentElement.lang = lang;
    });
    const lang = localStorage.getItem('lang');
    if (lang) {
      this.translate.use(lang);
    } else {
      localStorage.setItem('lang', 'en');
      this.translate.use('en');
    }
  }
}
