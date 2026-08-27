export const environment = {
  production: false,
  test: false,
  apiUrl: 'http://localhost:5045/api/',
  pageSize: 20,
  msalConfig: {   
      apiUrl: 'http://localhost:5045/api/',
      clientId: 'ec58f4a5-fe19-41f0-b04b-cb15529bbdf0',
      tenantId: '9dad3b99-d169-4360-8407-ef268e9b71c5',
      redirectUri: 'http://localhost:4200',
      authority: 'https://login.microsoftonline.com/' 
  }

};
