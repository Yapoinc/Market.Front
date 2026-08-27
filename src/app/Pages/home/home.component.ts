import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ToolbarModule } from 'primeng/toolbar';
import { useAuth } from '../../core/http/auth';

@Component({
  selector: 'app-home-component',
  imports: [ButtonModule, ToolbarModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.sass',
})
export class HomeComponent {
  readonly auth = useAuth();

  async login() {
    await this.auth.msalInstance.loginRedirect();
  }

  async logout() {
    this.auth.msalInstance.logoutRedirect({
      postLogoutRedirectUri: 'http://localhost:4200'
    });
  }
}

