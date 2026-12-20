import { createContext, useContext, useEffect, useState } from 'react';
import * as api from '../lib/api';

const SESSION_KEY = 'brew-session';
const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

function readSession() {
  return JSON.parse(
    localStorage.getItem(SESSION_KEY) ??
      sessionStorage.getItem(SESSION_KEY) ??
      'null',
  );
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession); // { token, user }
  const token = session?.token ?? null;

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    setSession(null);
  }

  // "Keep me signed in" survives closing the browser; otherwise the tab only.
  function startSession(newSession, remember) {
    clearSession();
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem(SESSION_KEY, JSON.stringify(newSession));
    setSession(newSession);
  }

  function setUser(user) {
    startSession({ token, user }, SESSION_KEY in localStorage);
  }

  // Runs an API call that needs a login, and logs out if it has expired.
  async function withToken(call) {
    try {
      return await call(token);
    } catch (e) {
      if (e.status === 401) clearSession();
      throw e;
    }
  }

  // The stored user can be out of date, for example after becoming an admin.
  useEffect(() => {
    if (!token) return;
    let current = true;
    withToken(api.getProfile)
      .then((user) => current && setUser(user))
      .catch(() => {}); // Offline: keep the stored user.
    return () => {
      current = false;
    };
  }, [token]);

  const value = {
    user: session?.user ?? null,
    token,
    clearSession,
    withToken,
    async login(credentials, remember) {
      startSession(await api.login(credentials), remember);
    },
    async signup(details) {
      startSession(await api.signup(details), false);
    },
    async updateProfile(details) {
      setUser(await withToken((t) => api.updateProfile(details, t)));
    },
    logout() {
      // The user is logged out here even if the server can't be reached.
      api.logout(token).catch(() => {});
      clearSession();
    },
  };

  return <AuthContext value={value}>{children}</AuthContext>;
}
