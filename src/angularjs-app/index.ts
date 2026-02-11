// Ce fichier charge et initialise l'application AngularJS
// Il doit être importé dans main.ts avant le bootstrap d'Angular

import * as angular from 'angular';
import 'angular-route';

// Importer tous les fichiers AngularJS
import './app.js';
import './main.controller.js';
import './about.controller.js';
import './user.service.js';
import './user-card.directive.js';

// S'assurer qu'Angular est disponible globalement
(window as any).angular = angular;

console.log('Fichiers AngularJS chargés');
