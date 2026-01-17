import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideProtractorTestingSupport } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideProtractorTestingSupport(), 
    provideRouter(routes)
  ]
};
