(function() {
  'use strict';

  angular
    .module('angularJsApp')
    .factory('UserService', ['$http',
      function UserService($http) {
        var service = {
          getUsers: getUsers,
          getUserById: getUserById,
          addUser: addUser
        };

        // Données mockées pour l'exemple
        var users = [
          { id: 1, name: 'Jean Dupont', email: 'jean.dupont@example.com', role: 'Admin' },
          { id: 2, name: 'Marie Martin', email: 'marie.martin@example.com', role: 'User' },
          { id: 3, name: 'Pierre Durand', email: 'pierre.durand@example.com', role: 'User' },
          { id: 4, name: 'Sophie Bernard', email: 'sophie.bernard@example.com', role: 'Manager' }
        ];

        return service;

        ////////////////

        function getUsers() {
          // Dans une vraie application, ce serait un appel HTTP
          // return $http.get('/api/users');
          return angular.copy(users);
        }

        function getUserById(id) {
          return users.find(function(user) {
            return user.id === id;
          });
        }

        function addUser(user) {
          user.id = users.length + 1;
          users.push(user);
          return user;
        }
      }]);



})();
