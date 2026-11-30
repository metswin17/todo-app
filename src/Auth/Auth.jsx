import { useContext } from 'react';
import { AuthContext } from './Context';

function Auth({ capability, children }) {
  const auth = useContext(AuthContext);

  const okToRender =
    auth.loggedIn &&
    (!capability || auth.can(capability));

  return okToRender ? children : null;
}

export default Auth;