import { render, screen, fireEvent } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';
import Cookies from 'js-cookie';
import { AuthProvider } from './Context';
import App from '../App';

function renderApp() {
  return render(
    <MantineProvider env="test">
      <AuthProvider>
        <App />
      </AuthProvider>
    </MantineProvider>
  );
}

describe('Authentication Tests', () => {
  beforeEach(() => {
    Cookies.remove('auth');
    localStorage.clear();
  });

  afterEach(() => {
    Cookies.remove('auth');
  });

  it('shows the login form when logged out', () => {
    renderApp();

    expect(screen.getByPlaceholderText('Username')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Login', exact: true })).toBeInTheDocument();
  });

  it('hides protected content when logged out', () => {
    renderApp();

    expect(screen.queryByTestId('todo-header')).not.toBeInTheDocument();
    expect(screen.queryByText('Add To Do Item')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Add Item' })).not.toBeInTheDocument();
  });

  it('allows admin to read and create tasks', () => {
    renderApp();

    fireEvent.change(screen.getByPlaceholderText('Username'), {
      target: { value: 'admin' },
    });

    fireEvent.change(screen.getByPlaceholderText('Password'), {
      target: { value: 'ADMIN' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Login', exact: true }));

    expect(screen.getByTestId('todo-header')).toBeInTheDocument();
    expect(screen.getByText('Add To Do Item')).toBeInTheDocument();
  });

  it('allows regular users to read but not create tasks', () => {
    renderApp();

    fireEvent.change(screen.getByPlaceholderText('Username'), {
      target: { value: 'user' },
    });

    fireEvent.change(screen.getByPlaceholderText('Password'), {
      target: { value: 'USER' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Login', exact: true }));

    expect(screen.getByTestId('todo-header')).toBeInTheDocument();
    expect(screen.queryByText('Add To Do Item')).not.toBeInTheDocument();
  });

  it('allows writers to create but not read tasks', () => {
    renderApp();

    fireEvent.change(screen.getByPlaceholderText('Username'), {
      target: { value: 'writer' },
    });

    fireEvent.change(screen.getByPlaceholderText('Password'), {
      target: { value: 'WRITER' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Login', exact: true }));

    expect(screen.getByText('Add To Do Item')).toBeInTheDocument();
    expect(screen.queryByTestId('todo-header')).not.toBeInTheDocument();
  });

  it('rejects invalid login credentials', () => {
    renderApp();

    fireEvent.change(screen.getByPlaceholderText('Username'), {
      target: { value: 'admin' },
    });

    fireEvent.change(screen.getByPlaceholderText('Password'), {
      target: { value: 'WRONG' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Login', exact: true }));

    expect(screen.getByText('Invalid username or password')).toBeInTheDocument();
    expect(screen.queryByTestId('todo-header')).not.toBeInTheDocument();
    expect(Cookies.get('auth')).toBeUndefined();
  });

  it('logs out and removes the authentication cookie', () => {
    renderApp();

    fireEvent.change(screen.getByPlaceholderText('Username'), {
      target: { value: 'admin' },
    });

    fireEvent.change(screen.getByPlaceholderText('Password'), {
      target: { value: 'ADMIN' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Login', exact: true }));

    expect(Cookies.get('auth')).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: 'Logout' }));

    expect(screen.getByPlaceholderText('Username')).toBeInTheDocument();
    expect(screen.queryByTestId('todo-header')).not.toBeInTheDocument();
    expect(Cookies.get('auth')).toBeUndefined();
  });

});