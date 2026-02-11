import { Component, AfterViewInit, Inject, Optional } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements AfterViewInit {
  title = 'Migration AngularJS vers Angular 21';
  showAngularJS = false;

  constructor(
      @Optional() @Inject('$compile') private $compile: any,
      @Optional() @Inject('$rootScope') private $rootScope: any
  ) {
    console.log('ici')
  }

  ngAfterViewInit() {
    // Compiler et injecter le template AngularJS après l'initialisation
    if (this.$compile && this.$rootScope) {
      this.injectAngularJSTemplate();
    }
  }

  toggleView() {
    this.showAngularJS = !this.showAngularJS;
  }

  private injectAngularJSTemplate() {
    // Attendre que le DOM et AngularJS soient prêts
    setTimeout(() => {
      const container = document.getElementById('angularjs-content');
      const template = document.getElementById('angularjs-main.html');

      if (container && template && this.$compile) {
        try {
          const compiledTemplate = this.$compile(template.innerHTML)(this.$rootScope);
          container.appendChild(compiledTemplate[0]);
          this.$rootScope.$digest();
        } catch (error) {
          console.error('Erreur lors de la compilation AngularJS:', error);
        }
      }
    }, 200);
  }
}
