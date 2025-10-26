export type Credentials = { username: string; password: string };
const KEY = 'auth_token';

export function login({ username, password }: Credentials): boolean {
  if (username === 'admin' && password === 'admin123') {
    localStorage.setItem(KEY, 'demo-token');
    return true;
  }
  logout();
  return false;
}

export function logout() {
  localStorage.removeItem(KEY);
}

export function isAuthenticated(): boolean {
  return !!localStorage.getItem(KEY);
}
