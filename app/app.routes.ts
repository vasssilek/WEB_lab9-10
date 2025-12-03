import { Routes } from '@angular/router';
import { ClassComponent } from './class-component/class-component';
import { ArrayOneComponent } from './array-one/array-one';

export const routes: Routes = [
  { path: '', redirectTo: 'class', pathMatch: 'full' },

  { path: 'class', component: ClassComponent },
  { path: 'array-one', component: ArrayOneComponent },
];
