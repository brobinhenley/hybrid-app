# Guide de Migration Pratique

## 🎯 Objectif
Migrer votre application AngularJS vers Angular 21 de manière progressive et sécurisée.

## 📊 Étapes détaillées

### 1. Audit de l'application existante

#### Checklist d'audit
- [ ] Lister tous les modules AngularJS
- [ ] Inventorier les controllers
- [ ] Recenser les services et factories
- [ ] Identifier les directives
- [ ] Documenter les routes
- [ ] Vérifier les dépendances externes
- [ ] Mesurer la complexité de chaque composant

#### Outils recommandés
```bash
# Analyse de la taille du code
npm install -g cloc
cloc src/ --by-file

# Détection des dépendances
npm list
```

### 2. Priorisation des migrations

#### Critères de priorisation
1. **Valeur métier** : Commencer par ce qui apporte le plus de valeur
2. **Complexité** : Migrer d'abord les éléments simples pour gagner en confiance
3. **Dépendances** : Identifier les composants sans dépendances
4. **Fréquence d'utilisation** : Prioriser les composants les plus utilisés

#### Exemple de matrice
| Composant | Complexité | Valeur | Dépendances | Priorité |
|-----------|------------|--------|-------------|----------|
| Dashboard | Faible     | Haute  | 2           | 1        |
| UserList  | Moyenne    | Haute  | 1           | 2        |
| Settings  | Faible     | Moyenne| 0           | 3        |

### 3. Migration d'un composant type

#### Exemple : Controller → Component

**Avant (AngularJS)**
```javascript
angular.module('app')
  .controller('UserListController', function($scope, UserService) {
    var vm = this;
    vm.users = [];
    
    vm.loadUsers = function() {
      UserService.getUsers().then(function(data) {
        vm.users = data;
      });
    };
    
    vm.loadUsers();
  });
```

**Après (Angular 21)**
```typescript
import { Component, OnInit } from '@angular/core';
import { UserService } from './user.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {
  users: User[] = [];

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe(users => {
      this.users = users;
    });
  }
}
```

### 4. Migration des services

#### Exemple : Factory → Service

**Avant (AngularJS)**
```javascript
angular.module('app')
  .factory('UserService', function($http) {
    return {
      getUsers: function() {
        return $http.get('/api/users');
      },
      getUserById: function(id) {
        return $http.get('/api/users/' + id);
      }
    };
  });
```

**Après (Angular 21)**
```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = '/api/users';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }
}
```

### 5. Adaptation des templates

#### Avant (AngularJS)
```html
<div ng-controller="UserListController as vm">
  <h2>{{ vm.title }}</h2>
  <ul>
    <li ng-repeat="user in vm.users">
      {{ user.name }} - {{ user.email }}
    </li>
  </ul>
  <button ng-click="vm.addUser()">Ajouter</button>
</div>
```

#### Après (Angular 21)
```html
<div>
  <h2>{{ title }}</h2>
  <ul>
    <li *ngFor="let user of users">
      {{ user.name }} - {{ user.email }}
    </li>
  </ul>
  <button (click)="addUser()">Ajouter</button>
</div>
```

### 6. Équivalences courantes

| AngularJS | Angular 21 |
|-----------|------------|
| `ng-repeat` | `*ngFor` |
| `ng-if` | `*ngIf` |
| `ng-show/ng-hide` | `[hidden]` ou `*ngIf` |
| `ng-click` | `(click)` |
| `ng-model` | `[(ngModel)]` |
| `ng-class` | `[ngClass]` |
| `ng-style` | `[ngStyle]` |
| `$scope.$watch` | RxJS Observable |
| `$http` | `HttpClient` |
| `$timeout` | `setTimeout` ou RxJS timer |
| `$q` | RxJS Promises/Observables |

### 7. Gestion de l'état

#### AngularJS ($scope)
```javascript
$scope.$watch('user', function(newVal, oldVal) {
  console.log('User changed');
});
```

#### Angular 21 (RxJS + Signals)
```typescript
// Avec BehaviorSubject
private userSubject = new BehaviorSubject<User>(null);
user$ = this.userSubject.asObservable();

// Avec Signals (Angular 21)
user = signal<User>(null);
effect(() => {
  console.log('User changed:', this.user());
});
```

### 8. Tests

#### Configuration Jest pour l'hybride
```json
{
  "preset": "jest-preset-angular",
  "setupFilesAfterEnv": ["<rootDir>/setup-jest.ts"],
  "testPathIgnorePatterns": [
    "/node_modules/",
    "/angularjs-app/"
  ]
}
```

#### Tester un composant Angular
```typescript
describe('UserListComponent', () => {
  let component: UserListComponent;
  let fixture: ComponentFixture<UserListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserListComponent ],
      imports: [ HttpClientTestingModule ]
    }).compileComponents();

    fixture = TestBed.createComponent(UserListComponent);
    component = fixture.componentInstance;
  });

  it('should load users on init', () => {
    component.ngOnInit();
    expect(component.users.length).toBeGreaterThan(0);
  });
});
```

### 9. Performance

#### Optimisations recommandées
1. **Lazy loading** : Charger les modules à la demande
2. **OnPush Change Detection** : Optimiser la détection de changements
3. **TrackBy** : Pour les ngFor
4. **AOT Compilation** : Compiler en avance
5. **Tree shaking** : Éliminer le code inutilisé

```typescript
@Component({
  selector: 'app-user-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // ...
})
```

### 10. Checklist de migration par composant

- [ ] Créer le composant Angular 21
- [ ] Migrer la logique du controller
- [ ] Adapter le template
- [ ] Migrer les styles
- [ ] Créer les tests unitaires
- [ ] Tester l'intégration
- [ ] Documenter les changements
- [ ] Mettre à jour le routage
- [ ] Déployer en production
- [ ] Surveiller les erreurs
- [ ] Supprimer le code AngularJS

### 11. Gestion des erreurs courantes

#### Erreur : "Injector not found"
**Solution** : Vérifier que le module est bien importé dans AppModule

#### Erreur : "Can't bind to 'ngModel'"
**Solution** : Importer FormsModule

```typescript
import { FormsModule } from '@angular/forms';

@NgModule({
  imports: [FormsModule]
})
```

#### Erreur : Zone déjà chargé
**Solution** : Utiliser `ngZone: 'noop'` dans le bootstrap

### 12. Timeline recommandée

| Phase | Durée estimée | Description |
|-------|---------------|-------------|
| Audit | 1-2 semaines | Analyse complète |
| Setup hybride | 1 semaine | Infrastructure |
| Migration pilote | 2-3 semaines | 1-2 composants test |
| Migration progressive | 3-6 mois | Selon la taille |
| Nettoyage | 2-4 semaines | Suppression AngularJS |
| Optimisation | 2 semaines | Performance |

### 13. Ressources et support

#### Documentation
- https://angular.dev/guide/upgrade
- https://github.com/angular/angular
- https://rxjs.dev/

#### Communauté
- Angular Discord
- Stack Overflow
- Reddit r/Angular2

#### Formation
- Cours Angular officiels
- Workshops TypeScript
- Certification Angular

## 🎓 Bonnes pratiques

1. **Ne pas tout migrer d'un coup**
2. **Tester continuellement**
3. **Documenter les décisions**
4. **Former l'équipe progressivement**
5. **Garder les deux versions fonctionnelles**
6. **Monitorer les performances**
7. **Prévoir du temps pour les imprévus**

## ⚡ Quick wins

- Migrer d'abord les services (plus facile)
- Utiliser les pipes Angular pour les filtres
- Adopter TypeScript progressivement
- Mettre en place le linting dès le début

Bon courage pour votre migration ! 🚀
