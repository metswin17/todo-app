import { useContext, useState } from 'react';
import { Button, TextInput, PasswordInput, Group, Text } from '@mantine/core';
import { AuthContext } from './Context';

function Login() {
  const auth = useContext(AuthContext);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (auth.login(username, password)) {
      setUsername('');
      setPassword('');
      setError('');
    } else {
      setError('Invalid username or password');
    }
  }

  function handleRegister() {
    if (auth.register(username, password)) {
      setUsername('');
      setPassword('');
      setError('');
    } else {
      setError('Username already exists or invalid credentials');
    }
  }

  if (auth.loggedIn) {
    return (
      <Group>
        <Text>Welcome, {auth.user.name}</Text>
        <Button onClick={auth.logOut}>
          Logout
        </Button>
      </Group>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <Group>
        <TextInput
          placeholder="Username"
          aria-label="Username"
          value={username}
          onChange={event => setUsername(event.target.value)}
          required
        />

        <PasswordInput
          w={220}
          placeholder="Password"
          aria-label="Password"
          value={password}
          onChange={event => setPassword(event.target.value)}
          required
        />

        <Button type="submit">Login</Button>

        <Button
  type="button"
  variant="outline"
  onClick={handleRegister}
>
  Create Account
</Button>
      </Group>

      {error && <Text c="red">{error}</Text>}
    </form>
  );
}

export default Login;