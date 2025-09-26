import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThankyouComponent } from './thankyou/thankyou.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ThankyouComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'thank-you';
}
