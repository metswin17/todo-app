
import { createContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import Cookies from 'js-cookie';

export const AuthContext = createContext();

// Simulated user accounts
const testUsers = [
  {
    username: 'admin',
    password: 'ADMIN',
    name: 'Administrator',
    role: 'admin',
    capabilities: ['create', 'read', 'update', 'delete'],
  },
  {
    username: 'editor',
    password: 'EDITOR',
    name: 'Editor',
    role: 'editor',
    capabilities: ['read', 'update'],
  },
  {
    username: 'writer',
    password: 'WRITER',
    name: 'Writer',
    role: 'writer',
    capabilities: ['create'],
  },
  {
    username: 'user',
    password: 'USER',
    name: 'User',
    role: 'user',
    capabilities: ['read'],
  },
];

// Create a simulated JWT token
function createToken(user) {
  const header = btoa(JSON.stringify({
    alg: 'none',
    typ: 'JWT',
  }));

  const payload = btoa(JSON.stringify({
    username: user.username,
    name: user.name,
    role: user.role,
    capabilities: user.capabilities,
  }));

  return `${header}.${payload}.`;
}

// Authentication Provider
export function AuthProvider({ children }) {
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState({});

  // Check user permissions
  function can(capability) {
    return user.capabilities?.includes(capability) ?? false;
  }

  // Validate the simulated token
  function validateToken(token) {
    try {
      const decoded = jwtDecode(token);

      const validUser = testUsers.find(
        account => account.username === decoded.username
      );

      if (!validUser || token !== createToken(validUser)) {
        throw new Error('Invalid token');
      }

      setUser(decoded);
      setLoggedIn(true);
      Cookies.set('auth', token, { expires: 1 });

      return true;
    } catch {
      setUser({});
      setLoggedIn(false);
      Cookies.remove('auth');

      return false;
    }
  }

  // Login
  function login(username, password) {
    const validUser = testUsers.find(
      account =>
        account.username === username &&
        account.password === password
    );

    if (validUser) {
      return validateToken(createToken(validUser));
    }

    return false;
  }

  // Register a simulated user
  function register(username, password) {
    if (!username.trim() || !password.trim()) {
      return false;
    }

    const existingUser = testUsers.find(
      account => account.username === username
    );

    if (existingUser) {
      return false;
    }

    const newUser = {
      username,
      password,
      name: username,
      role: 'user',
      capabilities: ['read'],
    };

    testUsers.push(newUser);

    return login(username, password);
  }

  // Logout
  function logOut() {
    setLoggedIn(false);
    setUser({});
    Cookies.remove('auth');
  }

  // Restore login from cookie
  useEffect(() => {
    const token = Cookies.get('auth');

    if (token) {
      validateToken(token);
    }
  }, []);

  // Share authentication functionality
  return (
    <AuthContext.Provider
      value={{
        loggedIn,
        user,
        can,
        login,
        register,
        logOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
