import { Component, inject } from '@angular/core';
import { getToken, useAuth } from '../../core/http/auth';
import { ButtonModule } from 'primeng/button';
import { ToolbarModule } from 'primeng/toolbar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-toolbar-comp',
  standalone: true,
  imports: [ButtonModule, ToolbarModule],
  templateUrl: './toolbar.comp.html',
  styleUrl: './toolbar.comp.sass',
})
export class ToolbarComp {
  private readonly router = inject(Router);
  readonly auth = useAuth();
  constructor() {
   
  }

  protected navigateToBrands() {
    this.router.navigate(['/brands']);
  }

  async login() {
    await this.auth.msalInstance.loginRedirect();
 

  }

  async logout() {
    await this.auth.msalInstance.logoutRedirect({
      account: this.auth.account() ?? undefined,
      postLogoutRedirectUri: 'http://localhost:4200',
    });
    this.auth.account.set(null);
  }
}
