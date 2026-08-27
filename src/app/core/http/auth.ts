import { signal } from '@angular/core';
import { AccountInfo, PublicClientApplication } from '@azure/msal-browser';
import { environment } from '../../../environments/environment';

const config = {
    auth: {
        clientId: environment.msalConfig.clientId,
        authority: `${environment.msalConfig.authority}${environment.msalConfig.tenantId}`,
        redirectUri: environment.msalConfig.redirectUri,
    },
    // sessionStorage keeps the token cache per-tab and clears it when the tab
    // closes — smaller XSS window than localStorage. MSAL owns this cache;
    // never copy tokens out of it into our own storage.
    cache: {
        cacheLocation: 'sessionStorage' as const,
    },
};

// Scopes requested for our API. Used for every silent token acquisition.
export const apiScopes = ['api://ec58f4a5-fe19-41f0-b04b-cb15529bbdf0/api.read'];

const data = {
    // Reactive signal so the UI can show login/logout state. MSAL still owns
    // the account; this just mirrors it for the template.
    account: signal<AccountInfo | null>(null),
    msalInstance: new PublicClientApplication(config),
    // In-memory convenience cache of the last acquired token. NOT the source
    // of truth — call getToken() to get a guaranteed-valid token.
    token: signal<string | null>(null),
};

// Initialize MSAL exactly once at app startup. handleRedirectPromise()
// also clears any stale "interaction_in_progress" flag left in storage
// by a popup/redirect that never completed.
export async function initAuth() {
    await data.msalInstance.initialize();
    await data.msalInstance.handleRedirectPromise();
    const accounts = data.msalInstance.getAllAccounts();
    if (accounts.length > 0) {
        data.account.set(accounts[0]);
    }
}

// Acquire a valid access token on demand. MSAL returns a cached token
// instantly if it's still valid, or silently refreshes it if expired.
// This is the source of truth for the token — do not persist the result.
export async function getToken(): Promise<string | null> {
  
    const account = data.account();
    if (!account) {
        return null;
    }
    const result = await data.msalInstance.acquireTokenSilent({
        account,
        scopes: apiScopes,
    });
    data.token.set(result.accessToken);
   
    return result.accessToken;
}

export function useAuth() {
    return data;
}
