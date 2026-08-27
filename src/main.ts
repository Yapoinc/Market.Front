import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/Pages/App/app';
import { initAuth } from './app/core/http/auth';

// MSAL must be initialized before any login/token call, so do it once
// before bootstrapping the app.
initAuth()
  .then(() => bootstrapApplication(App, appConfig))
  .catch((err) => console.error(err));
