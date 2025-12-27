import { APIRequestContext, expect } from '@playwright/test';

export class AuthApi {
  constructor(private request: APIRequestContext) {}

  async registerUser(email: string, password: string, roles = ['ROLE_ADMIN']) {
    const response = await this.request.post(
      'https://api.club-administration.qa.qubika.com/api/auth/register',
      {
        data: { email, password, roles }
      }
    );

    expect(response.ok()).toBeTruthy();
    return response.json();
  }
}