import {ApplicationConfig, DEFAULT_CURRENCY_CODE, LOCALE_ID, provideBrowserGlobalErrorListeners} from '@angular/core';
import {provideRouter, withDebugTracing} from '@angular/router';
import '@angular/common/locales/global/fr';

//import { routes } from './app.routes';
import {provideHttpClient, withInterceptors} from '@angular/common/http';
//import {loggingInterceptor} from './interceptor/logging-interceptor';
//import {tokenInterceptor} from './interceptor/token-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    {provide: LOCALE_ID, useValue: 'fr-FR' },
    {provide: DEFAULT_CURRENCY_CODE, useValue: 'EUR' },
    provideBrowserGlobalErrorListeners(),
    //provideRouter(routes, withDebugTracing()),
    //provideHttpClient(withInterceptors([loggingInterceptor, tokenInterceptor])),
  ]
};
