import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Angular21Component } from './angular21/angular21.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/angular21',
    pathMatch: 'full'
  },
  {
    path: 'angular21',
    component: Angular21Component
  },
  // Les routes AngularJS seront gérées par le router AngularJS
  // On peut les intercepter ici si nécessaire
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
