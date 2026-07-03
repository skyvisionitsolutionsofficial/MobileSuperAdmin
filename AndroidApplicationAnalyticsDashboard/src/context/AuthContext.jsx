import { createContext, useContext, useReducer, useEffect } from 'react';
import { MOCK_CREDENTIALS } from '@/utils/constants.js';
import { apiLogin } from '@/api/auth.js';

const AuthContext = createContext(null);

// Synchronously retrieve initial state from localStorage or sessionStorage to prevent auto-logout
const savedToken = localStorage.getItem('appsight_token') || sessionStorage.getItem('appsight_token');
let savedUser = null;
try {
  const userStr = localStorage.getItem('appsight_user') || sessionStorage.getItem('appsight_user');
  if (userStr) savedUser = JSON.parse(userStr);
} catch (e) {
  // ignore
}

const initialState = {
  user: savedUser,
  token: savedToken,
  isAuthenticated: !!savedToken && !!savedUser,
  isLoading: false,
  error: null,
};

const MOCK_USER = {
  id: 'admin-001',
  name: 'Nancy Admin',
  email: 'admin@appsight.io',
  avatarUrl: null,
  role: 'admin',
};

function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, isLoading: true, error: null };
    case 'LOGIN_SUCCESS':
      return { ...state, isLoading: false, user: action.payload.user, token: action.payload.token, isAuthenticated: true, error: null };
    case 'LOGIN_FAILURE':
      return { ...state, isLoading: false, error: action.payload, isAuthenticated: false };
    case 'LOGOUT':
      return { ...initialState, user: null, token: null, isAuthenticated: false };
    case 'RESTORE_SESSION':
      return { ...state, user: action.payload.user, token: action.payload.token, isAuthenticated: true };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Fallback observer session synchronization
  useEffect(() => {
    try {
      const currentToken = localStorage.getItem('appsight_token') || sessionStorage.getItem('appsight_token');
      const currentUser  = localStorage.getItem('appsight_user') || sessionStorage.getItem('appsight_user');
      if (currentToken && currentUser && !state.isAuthenticated) {
        dispatch({ type: 'RESTORE_SESSION', payload: { token: currentToken, user: JSON.parse(currentUser) } });
      }
    } catch {
      // ignore
    }
  }, [state.isAuthenticated]);

  async function login(phoneNumber, password, rememberMe = false) {
    dispatch({ type: 'LOGIN_START' });

    try {
      // 1. Try real login API
      const res = await apiLogin(phoneNumber, password);
      
      const token = res.token || res.data?.token || 'api-token-' + Date.now();
      const user = res.user || res.data?.user || {
        id: res.user_id || 'admin',
        name: res.name || 'Daily Collection Admin',
        email: phoneNumber + '@appsight.io',
        role: 'admin',
      };

      if (rememberMe) {
        localStorage.setItem('appsight_token', token);
        localStorage.setItem('appsight_user', JSON.stringify(user));
      } else {
        sessionStorage.setItem('appsight_token', token);
        sessionStorage.setItem('appsight_user', JSON.stringify(user));
      }
      dispatch({ type: 'LOGIN_SUCCESS', payload: { user, token } });
      return { success: true };
    } catch (apiError) {
      // 2. Standard credentials fallback for sandbox testing
      if (phoneNumber === MOCK_CREDENTIALS.phoneNumber && password === MOCK_CREDENTIALS.password) {
        const token = 'mock-jwt-token-' + Date.now();
        const user  = MOCK_USER;
        if (rememberMe) {
          localStorage.setItem('appsight_token', token);
          localStorage.setItem('appsight_user', JSON.stringify(user));
        } else {
          sessionStorage.setItem('appsight_token', token);
          sessionStorage.setItem('appsight_user', JSON.stringify(user));
        }
        dispatch({ type: 'LOGIN_SUCCESS', payload: { user, token } });
        return { success: true };
      }

      // 3. Otherwise return API error
      const errorMsg = apiError?.response?.data?.message || apiError?.message || apiError || 'Invalid credentials. Please try again.';
      dispatch({ type: 'LOGIN_FAILURE', payload: errorMsg });
      return { success: false, error: errorMsg };
    }
  }

  function logout() {
    localStorage.removeItem('appsight_token');
    localStorage.removeItem('appsight_user');
    sessionStorage.removeItem('appsight_token');
    sessionStorage.removeItem('appsight_user');
    dispatch({ type: 'LOGOUT' });
  }

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
