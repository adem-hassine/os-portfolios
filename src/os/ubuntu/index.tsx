import { useCallback } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Ubuntu from './components/ubuntu';
import { UBUNTU_ROUTES, ubuntuAppPath } from './routes';
import './ubuntu.css';

export default function UbuntuDesktop() {
  const { appId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const phase = location.pathname === UBUNTU_ROUTES.BOOT ? 'boot' : location.pathname === UBUNTU_ROUTES.LOGIN ? 'login' : 'desktop';

  const onAppChange = useCallback(
    (id: string | null) => {
      navigate(id ? ubuntuAppPath(id) : UBUNTU_ROUTES.DESKTOP, { replace: true });
    },
    [navigate],
  );

  return (
    <Ubuntu
      initialApp={appId}
      phase={phase}
      onBootComplete={() => navigate(UBUNTU_ROUTES.LOGIN, { replace: true })}
      onLogin={() => navigate(UBUNTU_ROUTES.DESKTOP, { replace: true })}
      onAppChange={onAppChange}
    />
  );
}
