(function() {
  'use strict';

  angular
    .module('angularJsApp')
    .controller('AboutController', AboutController);

  AboutController.$inject = [];

  function AboutController() {
    var vm = this;

    vm.title = 'À propos de cette application AngularJS';
    vm.description = 'Cette application AngularJS est en cours de migration vers Angular 21. ' +
                     'Elle continuera de fonctionner pendant toute la durée de la migration.';

    activate();

    ////////////////

    function activate() {
      console.log('AboutController activé');
    }
  }

})();
