(function() {
  'use strict';

  angular
    .module('angularJsApp')
    .directive('userCard', userCard);

  function userCard() {
    return {
      restrict: 'E',
      scope: {
        user: '='
      },
      template: '<div class="angularjs-user-card">' +
                '<div class="user-name">{{ user.name }}</div>' +
                '<div class="user-email">{{ user.email }}</div>' +
                '<div class="user-role">{{ user.role }}</div>' +
                '</div>',
      link: function(scope, element, attrs) {
        console.log('Directive userCard liée pour:', scope.user.name);
      }
    };
  }

})();
