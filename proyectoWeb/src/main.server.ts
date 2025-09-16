import { bootstrapApplication } from '@angular/platform-browser';
import { config } from './app/app.config.server';
import { AppComponent, routes } from './app/app';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { renderApplication } from '@angular/platform-server';
import { ApplicationRef } from '@angular/core';
import 'zone.js/node';


//const bootstrap = () => bootstrapApplication(AppComponent, config);
export function bootstrap(): Promise<ApplicationRef> {
  return bootstrapApplication(AppComponent, {
    providers: [
      provideRouter(routes),
      provideHttpClient(withFetch())
    ]
  });
}


export default bootstrap;
