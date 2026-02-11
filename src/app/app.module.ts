import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { UpgradeModule } from '@angular/upgrade/static';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { Angular21Component } from './angular21/angular21.component';

@NgModule({
  declarations: [
    AppComponent,
    Angular21Component
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    UpgradeModule
  ],
  providers: [
    {
      provide: '$compile',
      useFactory: (injector: any) => injector.get('$compile'),
      deps: ['$injector']
    },
    {
      provide: '$rootScope',
      useFactory: (injector: any) => injector.get('$rootScope'),
      deps: ['$injector']
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {
  constructor(private upgrade: UpgradeModule) {
    this.upgrade.bootstrap(document.body, ['angularJsApp'], { strictDi: false });
  }

  ngDoBootstrap() {

    setTimeout(() => {
      const injector = this.upgrade.$injector;
      console.log('Injection AngularJS', injector);
      // stocke l'injector dans un service global ou passe-le au composant
    }, 0);
  }
}
