(function() {
  'use strict';

  angular
    .module('angularJsApp')
    .controller('MainController', MainController);

  MainController.$inject = ['$scope', 'UserService'];

  function MainController($scope, UserService) {
    var vm = this;

    // Propriétés
    vm.message = 'Bienvenue dans l\'application AngularJS Legacy';
    vm.counter = 0;
    vm.users = [];

    // Méthodes
    vm.increment = increment;
    vm.loadUsers = loadUsers;

    // Initialisation
    activate();

    ////////////////

    function activate() {
      console.log('MainController activé');
      loadUsers();
    }

    function increment() {
      vm.counter++;
      console.log('Compteur incrémenté:', vm.counter);
    }

    function loadUsers() {
      vm.users = UserService.getUsers();
      console.log('Utilisateurs chargés:', vm.users.length);
    }
  }

})();
