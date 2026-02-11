import { Component, OnInit } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-angular21',
  templateUrl: './angular21.component.html',
  styleUrls: ['./angular21.component.scss']
})
export class Angular21Component implements OnInit {
  title = 'Composant Angular 21';
  features = [
    'Standalone Components',
    'Signals',
    'TypeScript 5.6',
    'Amélioration des performances',
    'Meilleure gestion des états'
  ];

  users = [
    { id: 1, name: 'Alice Dupont', role: 'Développeuse' },
    { id: 2, name: 'Bob Martin', role: 'Designer' },
    { id: 3, name: 'Claire Bernard', role: 'Chef de projet' }
  ];

  ngOnInit(): void {
    console.log('Composant Angular 21 initialisé');
  }

  addUser(): void {
    const newId = this.users.length + 1;
    this.users.push({
      id: newId,
      name: `Utilisateur ${newId}`,
      role: 'Nouveau'
    });
  }
}
