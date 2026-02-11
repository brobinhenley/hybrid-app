# Interopérabilité AngularJS ↔ Angular 21

## 🔄 Vue d'ensemble

Ce document explique comment faire communiquer AngularJS et Angular 21 pendant la période de migration.

## 1. Downgrade : Utiliser Angular dans AngularJS

### 1.1 Downgrade un composant Angular

```typescript
// Dans Angular 21
import { Component } from '@angular/core';

@Component({
  selector: 'app-modern-widget',
  template: `
    <div class="modern-widget">
      <h3>{{ title }}</h3>
      <p>{{ content }}</p>
    </div>
  `
})
export class ModernWidgetComponent {
  @Input() title: string;
  @Input() content: string;
}

// Dans app.module.ts
import { downgradeComponent } from '@angular/upgrade/static';

// Enregistrer pour AngularJS
angular.module('angularJsApp')
  .directive('appModernWidget', 
    downgradeComponent({ 
      component: ModernWidgetComponent 
    }) as angular.IDirectiveFactory
  );
```

```html
<!-- Utilisation dans un template AngularJS -->
<div ng-controller="MyController">
  <app-modern-widget 
    title="vm.widgetTitle" 
    content="vm.widgetContent">
  </app-modern-widget>
</div>
```

### 1.2 Downgrade un service Angular

```typescript
// Service Angular 21
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  getData() {
    return ['Item 1', 'Item 2', 'Item 3'];
  }
}

// Dans app.module.ts
import { downgradeInjectable } from '@angular/upgrade/static';

angular.module('angularJsApp')
  .factory('dataService', 
    downgradeInjectable(DataService)
  );
```

```javascript
// Utilisation dans un controller AngularJS
angular.module('angularJsApp')
  .controller('MyController', function(dataService) {
    var vm = this;
    vm.items = dataService.getData();
  });
```

## 2. Upgrade : Utiliser AngularJS dans Angular

### 2.1 Upgrade un service AngularJS

```javascript
// Service AngularJS
angular.module('angularJsApp')
  .factory('LegacyService', function() {
    return {
      getLegacyData: function() {
        return 'Données legacy';
      }
    };
  });
```

```typescript
// Dans app.module.ts - Enregistrer le service
import { InjectionToken } from '@angular/core';

export const LEGACY_SERVICE = new InjectionToken('LegacyService');

@NgModule({
  providers: [
    {
      provide: LEGACY_SERVICE,
      useFactory: (injector: any) => injector.get('LegacyService'),
      deps: ['$injector']
    }
  ]
})
export class AppModule {}

// Utilisation dans un composant Angular 21
import { Component, Inject } from '@angular/core';
import { LEGACY_SERVICE } from './app.module';

@Component({
  selector: 'app-my-component',
  template: '<p>{{ legacyData }}</p>'
})
export class MyComponent {
  legacyData: string;

  constructor(@Inject(LEGACY_SERVICE) private legacyService: any) {
    this.legacyData = this.legacyService.getLegacyData();
  }
}
```

### 2.2 Upgrade une directive AngularJS

```javascript
// Directive AngularJS
angular.module('angularJsApp')
  .directive('legacyWidget', function() {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<div class="legacy">{{ data }}</div>'
    };
  });
```

```typescript
// Wrapper Angular 21
import { Directive, ElementRef, Injector, Input } from '@angular/core';
import { UpgradeComponent } from '@angular/upgrade/static';

@Directive({
  selector: 'legacy-widget'
})
export class LegacyWidgetDirective extends UpgradeComponent {
  @Input() data: any;

  constructor(elementRef: ElementRef, injector: Injector) {
    super('legacyWidget', elementRef, injector);
  }
}

// Enregistrer dans le module
@NgModule({
  declarations: [LegacyWidgetDirective]
})
export class AppModule {}
```

```html
<!-- Utilisation dans un template Angular -->
<legacy-widget [data]="myData"></legacy-widget>
```

## 3. Communication via événements

### 3.1 AngularJS → Angular (via $rootScope)

```javascript
// Dans AngularJS
angular.module('angularJsApp')
  .controller('SenderController', function($rootScope) {
    var vm = this;
    
    vm.sendMessage = function() {
      $rootScope.$broadcast('legacy-event', { 
        message: 'Hello from AngularJS' 
      });
    };
  });
```

```typescript
// Dans Angular 21
import { Component, Inject } from '@angular/core';

@Component({
  selector: 'app-receiver',
  template: '<p>{{ message }}</p>'
})
export class ReceiverComponent {
  message = '';

  constructor(@Inject('$rootScope') private $rootScope: any) {
    this.$rootScope.$on('legacy-event', (event: any, data: any) => {
      this.message = data.message;
    });
  }
}
```

### 3.2 Angular → AngularJS (via EventEmitter)

```typescript
// Dans Angular 21
import { Component, Output, EventEmitter } from '@angular/core';
import { downgradeComponent } from '@angular/upgrade/static';

@Component({
  selector: 'app-modern-sender',
  template: '<button (click)="send()">Send to AngularJS</button>'
})
export class ModernSenderComponent {
  @Output() messageSent = new EventEmitter<string>();

  send() {
    this.messageSent.emit('Hello from Angular 21');
  }
}

// Downgrade
angular.module('angularJsApp')
  .directive('appModernSender', 
    downgradeComponent({ 
      component: ModernSenderComponent 
    }) as angular.IDirectiveFactory
  );
```

```html
<!-- Dans AngularJS -->
<div ng-controller="ReceiverController as vm">
  <app-modern-sender 
    (message-sent)="vm.handleMessage($event)">
  </app-modern-sender>
  <p>{{ vm.receivedMessage }}</p>
</div>
```

```javascript
// Controller AngularJS
angular.module('angularJsApp')
  .controller('ReceiverController', function() {
    var vm = this;
    vm.receivedMessage = '';
    
    vm.handleMessage = function(message) {
      vm.receivedMessage = message;
    };
  });
```

## 4. Partage de données avec un service hybride

### 4.1 Créer un service hybride

```typescript
// shared-data.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedDataService {
  private dataSubject = new BehaviorSubject<any[]>([]);
  public data$: Observable<any[]> = this.dataSubject.asObservable();

  setData(data: any[]) {
    this.dataSubject.next(data);
  }

  getData(): any[] {
    return this.dataSubject.value;
  }
}

// Downgrade pour AngularJS
import { downgradeInjectable } from '@angular/upgrade/static';

angular.module('angularJsApp')
  .factory('sharedDataService', 
    downgradeInjectable(SharedDataService)
  );
```

```javascript
// Utilisation dans AngularJS
angular.module('angularJsApp')
  .controller('DataController', function(sharedDataService) {
    var vm = this;
    
    // Écrire des données
    vm.updateData = function() {
      sharedDataService.setData(['A', 'B', 'C']);
    };
    
    // Lire des données
    vm.data = sharedDataService.getData();
  });
```

```typescript
// Utilisation dans Angular 21
import { Component } from '@angular/core';
import { SharedDataService } from './shared-data.service';

@Component({
  selector: 'app-data-display',
  template: `
    <ul>
      <li *ngFor="let item of data$ | async">{{ item }}</li>
    </ul>
  `
})
export class DataDisplayComponent {
  data$ = this.sharedDataService.data$;

  constructor(private sharedDataService: SharedDataService) {}
}
```

## 5. Gestion du routing hybride

### 5.1 Configuration du routing mixte

```typescript
// app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Angular21Component } from './angular21/angular21.component';

const routes: Routes = [
  // Routes Angular 21
  { path: 'modern', component: Angular21Component },
  { path: 'modern/users', component: UsersComponent },
  
  // Fallback vers AngularJS pour les routes non reconnues
  { path: '**', redirectTo: '/modern' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { 
    useHash: false,
    initialNavigation: 'enabledBlocking'
  })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
```

```javascript
// Configuration AngularJS
angular.module('angularJsApp')
  .config(function($routeProvider, $locationProvider) {
    // Routes AngularJS legacy
    $routeProvider
      .when('/legacy', {
        template: '<legacy-component></legacy-component>'
      })
      .when('/legacy/admin', {
        template: '<admin-component></admin-component>'
      });
    
    $locationProvider.html5Mode(true);
  });
```

### 5.2 Navigation entre les deux systèmes

```typescript
// Dans Angular 21 - Naviguer vers AngularJS
import { Component, Inject } from '@angular/core';

@Component({
  selector: 'app-navigator',
  template: `
    <button (click)="goToLegacy()">Go to Legacy</button>
  `
})
export class NavigatorComponent {
  constructor(@Inject('$location') private $location: any) {}

  goToLegacy() {
    this.$location.path('/legacy');
  }
}
```

```javascript
// Dans AngularJS - Naviguer vers Angular
angular.module('angularJsApp')
  .controller('NavigatorController', function($location) {
    var vm = this;
    
    vm.goToModern = function() {
      $location.path('/modern');
    };
  });
```

## 6. Gestion des formulaires

### 6.1 Partager les validateurs

```typescript
// validator.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ValidatorService {
  validateEmail(email: string): boolean {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  validatePhone(phone: string): boolean {
    const regex = /^[\d\s\-\+\(\)]+$/;
    return regex.test(phone);
  }
}

// Downgrade
angular.module('angularJsApp')
  .factory('validatorService', 
    downgradeInjectable(ValidatorService)
  );
```

```javascript
// Utilisation dans AngularJS
angular.module('angularJsApp')
  .directive('emailValidator', function(validatorService) {
    return {
      require: 'ngModel',
      link: function(scope, element, attrs, ngModel) {
        ngModel.$validators.email = function(value) {
          return validatorService.validateEmail(value);
        };
      }
    };
  });
```

## 7. Bonnes pratiques

### ✅ À faire
- Utiliser des services partagés pour l'état global
- Préférer les Observables pour la communication asynchrone
- Documenter chaque pont entre les frameworks
- Tester l'interopérabilité

### ❌ À éviter
- Créer trop de dépendances croisées
- Mélanger $scope avec RxJS sans stratégie claire
- Oublier de gérer les souscriptions (memory leaks)
- Négliger la performance (double change detection)

## 8. Debugging

### Console helper
```typescript
// debug.service.ts
@Injectable({ providedIn: 'root' })
export class DebugService {
  logCommunication(from: string, to: string, data: any) {
    console.log(`[HYBRID] ${from} → ${to}:`, data);
  }
}
```

### Chrome DevTools
- Angular DevTools pour Angular 21
- AngularJS Batarang pour AngularJS
- Redux DevTools si vous utilisez NgRx

## Conclusion

L'interopérabilité entre AngularJS et Angular 21 nécessite:
1. Une bonne compréhension des deux frameworks
2. Une architecture bien pensée
3. Des tests rigoureux
4. Une documentation claire

N'oubliez pas : ces ponts sont temporaires. L'objectif final est de migrer complètement vers Angular 21 ! 🎯
