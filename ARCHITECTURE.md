# Architecture de l'Application Hybride

## 🏗️ Vue d'ensemble

```
┌─────────────────────────────────────────────────────────────────┐
│                     Application Hybride                          │
│                   AngularJS + Angular 21                         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │
        ┌─────────────────────┴──────────────────────┐
        │                                             │
        ▼                                             ▼
┌───────────────────┐                      ┌───────────────────┐
│   Angular 21      │                      │   AngularJS       │
│   (Moderne)       │                      │   (Legacy)        │
└───────────────────┘                      └───────────────────┘
        │                                             │
        │                                             │
        │         ┌──────────────────┐               │
        └────────▶│  UpgradeModule   │◀──────────────┘
                  │  (Pont/Bridge)   │
                  └──────────────────┘
```

## 📊 Architecture détaillée

```
hybrid-app/
│
├── 🎯 Bootstrap (main.ts)
│   │
│   ├─▶ Charge AngularJS
│   │   └── src/angularjs-app/index.ts
│   │
│   └─▶ Bootstrap Angular 21
│       └── AppModule (avec UpgradeModule)
│
├── 🅰️ Angular 21 Layer
│   │
│   ├── Components
│   │   ├── AppComponent (Racine)
│   │   └── Angular21Component
│   │
│   ├── Services
│   │   └── (Services Angular modernes)
│   │
│   ├── Routing
│   │   └── AppRoutingModule
│   │
│   └── Downgraded pour AngularJS
│       ├── Components → Directives AngularJS
│       └── Services → Factories AngularJS
│
├── 🔴 AngularJS Layer
│   │
│   ├── Module
│   │   └── angularJsApp
│   │
│   ├── Controllers
│   │   ├── MainController
│   │   └── AboutController
│   │
│   ├── Services
│   │   └── UserService
│   │
│   ├── Directives
│   │   └── userCard
│   │
│   └── Upgraded pour Angular
│       ├── Services → Angular Services
│       └── Directives → Angular Components
│
└── 🌉 Bridge (UpgradeModule)
    │
    ├── Downgrade (Angular → AngularJS)
    │   ├── downgradeComponent()
    │   └── downgradeInjectable()
    │
    └── Upgrade (AngularJS → Angular)
        ├── UpgradeComponent
        └── $injector
```

## 🔄 Flux de données

```
┌──────────────────────────────────────────────────────────────┐
│                     User Interface                            │
└──────────────┬───────────────────────────┬───────────────────┘
               │                           │
               │                           │
        ┌──────▼──────┐            ┌──────▼──────┐
        │   Angular   │            │  AngularJS  │
        │  Component  │            │  Controller │
        └──────┬──────┘            └──────┬──────┘
               │                           │
               │                           │
        ┌──────▼──────┐            ┌──────▼──────┐
        │   Angular   │◀──Bridge──▶│  AngularJS  │
        │   Service   │            │   Service   │
        └──────┬──────┘            └──────┬──────┘
               │                           │
               └───────────┬───────────────┘
                           │
                    ┌──────▼──────┐
                    │ Shared Data │
                    │   (State)   │
                    └─────────────┘
```

## 🔧 Cycle de vie de la migration

```
Phase 1: Setup Hybride
┌─────────────────────┐
│   100% AngularJS    │
└─────────────────────┘
           │
           ▼
┌─────────────────────┐
│ 90% AngularJS       │
│ 10% Angular 21      │ ← Infrastructure hybride
└─────────────────────┘

Phase 2: Migration Progressive
┌─────────────────────┐
│ 70% AngularJS       │
│ 30% Angular 21      │ ← Migration des composants simples
└─────────────────────┘
           │
           ▼
┌─────────────────────┐
│ 40% AngularJS       │
│ 60% Angular 21      │ ← Migration de la logique métier
└─────────────────────┘
           │
           ▼
┌─────────────────────┐
│ 10% AngularJS       │
│ 90% Angular 21      │ ← Finalisation
└─────────────────────┘

Phase 3: Nettoyage
┌─────────────────────┐
│   100% Angular 21   │ ← Application moderne
└─────────────────────┘
```

## 🎭 Communication inter-frameworks

### 1. Downgrade (Angular → AngularJS)

```
┌───────────────────────┐
│  Angular Component    │
│  @Component({...})    │
└──────────┬────────────┘
           │
           │ downgradeComponent()
           ▼
┌───────────────────────┐
│  AngularJS Directive  │
│  .directive('app-...')│
└───────────────────────┘
```

### 2. Upgrade (AngularJS → Angular)

```
┌───────────────────────┐
│  AngularJS Service    │
│  .factory('MyService')│
└──────────┬────────────┘
           │
           │ $injector.get()
           ▼
┌───────────────────────┐
│  Angular Service      │
│  @Injectable()        │
└───────────────────────┘
```

### 3. Communication via événements

```
Angular Component
      │
      │ EventEmitter
      ▼
  AngularJS
  $rootScope.$on()
      │
      │ $broadcast()
      ▼
Angular Component
```

## 📦 Structure des modules

```
AppModule (Angular 21)
│
├── BrowserModule
├── AppRoutingModule
│   └── Routes Angular 21
│
├── UpgradeModule ★
│   ├── bootstrap angularJsApp
│   └── Gestion des ponts
│
└── Declarations
    ├── AppComponent
    └── Angular21Component
```

```
angularJsApp (AngularJS)
│
├── ngRoute
├── Controllers
├── Services
├── Directives
└── Routes AngularJS
```

## 🚦 Stratégie de routing

```
URL: /modern
    ↓
┌─────────────────┐
│ Angular Router  │
│ routes.ts       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Angular21       │
│ Component       │
└─────────────────┘


URL: /legacy
    ↓
┌─────────────────┐
│ AngularJS       │
│ $routeProvider  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ AngularJS       │
│ View/Controller │
└─────────────────┘
```

## 🔐 Gestion de l'état partagé

```
┌──────────────────────────────────────────┐
│         Shared Data Service              │
│                                          │
│  - BehaviorSubject<Data>                │
│  - Observable<Data>                     │
│  - get/set methods                      │
└──────────┬───────────────────┬───────────┘
           │                   │
    ┌──────▼──────┐    ┌──────▼──────┐
    │   Angular   │    │  AngularJS  │
    │  Component  │    │  Controller │
    │             │    │             │
    │ Subscribe   │    │ Watch/      │
    │ to data$    │    │ Inject      │
    └─────────────┘    └─────────────┘
```

## 🎯 Points de décision

```
Nouveau feature ?
      │
      ▼
┌─────────────┐
│ Urgent ?    │───Yes──▶ Utiliser AngularJS (rapide)
└──────┬──────┘
       No
       │
       ▼
┌─────────────┐
│ Complexe ?  │───Yes──▶ Utiliser Angular 21 (maintenable)
└──────┬──────┘
       No
       │
       ▼
  Angular 21
  (par défaut)
```

## 📈 Métriques de migration

```
Temps ────────────────────────────────────────▶

Bundle Size
    │   ┌─────────────────────────┐
    │   │   Phase Hybride         │  (↑ Taille maximale)
    │   └─────────────────────────┘
    │        ╱                   ╲
    │       ╱                     ╲
    │      ╱                       ╲
    │     ╱                         ╲
    │────┘                           └───────  (↓ Taille optimale)
    │
    └────────────────────────────────────────▶

Performance
    │                               ┌────────  (↑ Performance)
    │                              ╱
    │                             ╱
    │                            ╱
    │                           ╱
    │   ┌──────────────────────┘
    │   │   Phase Hybride     │  (↓ Performance initiale)
    │───┴─────────────────────┘
    └────────────────────────────────────────▶
```

## 🛠️ Outils et technologies

```
Development
├── Angular CLI
├── TypeScript
├── Webpack
└── npm/yarn

Testing
├── Jasmine/Jest
├── Karma
└── Protractor/Cypress

Build & Deploy
├── Docker
├── CI/CD (Jenkins/GitHub Actions)
└── Cloud Platform

Monitoring
├── Angular DevTools
├── Batarang (AngularJS)
└── Chrome DevTools
```

## 🎓 Légende

- 🅰️ : Angular 21
- 🔴 : AngularJS
- 🌉 : Bridge/Pont
- ⭐ : Point clé
- ⚠️ : Attention
- ✅ : Bonne pratique

## 📚 Références

- [Angular Architecture Guide](https://angular.dev/guide/architecture)
- [NgUpgrade API](https://angular.dev/api/upgrade/static)
- [Migration Strategy](https://angular.dev/guide/upgrade-setup)
