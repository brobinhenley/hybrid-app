// Application AngularJS Legacy
(function() {
  'use strict';

  // Définition du module AngularJS
  angular
    .module('angularJsApp', ['ngRoute'])
    .config(routeConfig)
    .run(runBlock);

  // Configuration des routes AngularJS
  routeConfig.$inject = ['$routeProvider', '$locationProvider'];
  function routeConfig($routeProvider, $locationProvider) {
    $routeProvider
      .when('/angularjs', {
        template: '<div ng-controller="MainController as vm">' +
                  '<h3>{{ vm.message }}</h3>' +
                  '<p>Compteur: {{ vm.counter }}</p>' +
                  '<button ng-click="vm.increment()">Incrémenter</button>' +
                  '<div class="user-list">' +
                  '<h4>Liste des utilisateurs (depuis AngularJS)</h4>' +
                  '<ul>' +
                  '<li ng-repeat="user in vm.users">' +
                  '{{ user.name }} - {{ user.email }}' +
                  '</li>' +
                  '</ul>' +
                  '</div>' +
                  '</div>',
        controller: 'MainController',
        controllerAs: 'vm'
      })
      .when('/angularjs/about', {
        template: '<div ng-controller="AboutController as vm">' +
                  '<h3>{{ vm.title }}</h3>' +
                  '<p>{{ vm.description }}</p>' +
                  '</div>',
        controller: 'AboutController',
        controllerAs: 'vm'
      })
      .otherwise({
        redirectTo: '/angularjs'
      });

    // Configuration pour utiliser le mode HTML5
    $locationProvider.html5Mode(false);
  }

  runBlock.$inject = ['$rootScope'];
  function runBlock($rootScope) {
    console.log('Application AngularJS démarrée');
    
    $rootScope.$on('$routeChangeStart', function(event, next, current) {
      console.log('Navigation AngularJS:', next.$$route?.originalPath);
    });
  }

})();
