export interface ResetTokenPayload {
  email: string;
  id: string;
  purpose: 'password-reset';
}
