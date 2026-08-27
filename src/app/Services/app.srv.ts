import { Injectable, computed, inject, signal } from '@angular/core';
import {
  AccountInfo,
  InteractionRequiredAuthError,
  PublicClientApplication,
} from '@azure/msal-browser';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AppSrv {
  private _path = environment.apiUrl;
  private _httpClient= inject(HttpClient);


  
  

}
