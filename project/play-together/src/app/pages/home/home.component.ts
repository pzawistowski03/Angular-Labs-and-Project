import { Component } from '@angular/core';
import { CardComponent } from '../../shared/components/card/card.component';
import { LogoComponent } from '../../shared/components/logo/logo.component';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { TranslatePipe } from '@ngx-translate/core';
@Component({
  selector: 'app-home',
  imports: [CardComponent, LogoComponent, ButtonComponent, TranslatePipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {}
