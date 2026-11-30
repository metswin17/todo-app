import Todo from './Components/Todo';
import { SettingsProvider } from './Context/SettingsContext';
import Settings from './Components/Settings';

import Login from './Auth/Login';
import Auth from './Auth/Auth';

function App() {
  return (
    <SettingsProvider>
      <Login />

      <Auth>
        <Settings />
        <Todo />
      </Auth>
    </SettingsProvider>
  );
}

export default App;