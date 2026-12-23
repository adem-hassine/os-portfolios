import { useCallback } from 'react';
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import Windows from './components/windows';
import { isLocked } from './config/lock';
import type { LoginState } from './login';
import { WINDOWS_ROUTES, windowsAppPath } from './routes';
import './windows.css';

export default function WindowsDesktop() {
  const { appId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const onAppChange = useCallback(
    (id: string | null) => {
      navigate(id ? windowsAppPath(id) : WINDOWS_ROUTES.DESKTOP, { replace: true });
    },
    [navigate],
  );

  // A locked session signs in first, then comes back to the page it asked for.
  if (isLocked()) {
    const state: LoginState = { from: location.pathname };
    return <Navigate to={WINDOWS_ROUTES.LOGIN} replace state={state} />;
  }

  return <Windows initialApp={appId} onAppChange={onAppChange} />;
}
