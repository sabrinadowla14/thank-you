import { Routes } from '@angular/router';
import { ThankyouComponent } from './thankyou/thankyou.component';

export const routes: Routes = [
  { path: 'thankyou', component: ThankyouComponent },
  { path: '', redirectTo: 'thankyou', pathMatch: 'full' },
];
