import { useLocation, useNavigate } from 'react-router-dom';
import { Home, User, Layers, FileText, Award, Share2 } from 'lucide-react';
import { playConfirmSfx } from '../utils/sfx';

const NAV_TABS = [
  { path: '/', label: 'MENU', Icon: Home },
  { path: '/about', label: 'STATUS', Icon: User },
  { path: '/works', label: 'WORKS', Icon: Layers },
  { path: '/resume', label: 'RESUME', Icon: FileText },
  { path: '/certs', label: 'AWARDS', Icon: Award },
  { path: '/socials', label: 'LINK', Icon: Share2 },
];

export default function MobileBottomBar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="p3r-mobile-dock" aria-label="Mobile navigation">
      {NAV_TABS.map(({ path, label, Icon }) => {
        const active = location.pathname === path;
        return (
          <button
            key={path}
            type="button"
            className={`p3r-mobile-tab${active ? ' active' : ''}`}
            onClick={() => {
              if (!active) {
                playConfirmSfx();
                navigate(path);
              }
            }}
            aria-current={active ? 'page' : undefined}
          >
            <Icon size={16} strokeWidth={active ? 2.6 : 2} />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
