import { useNavigate } from "react-router-dom";
import { Download04Icon, Rocket01Icon, Settings02Icon } from '@hugeicons/core-free-icons';
import BranchedMenu from './BranchedMenu';

function Navbar() {
  const navigate = useNavigate();

  return (
    <>
        <div className="h-screen top-1 sticky">
            <BranchedMenu
            items={[
                {
                label: 'Getting started',
                children: [
                    { value: '/', label: 'Home', icon: Download04Icon },
                    { value: '/project', label: 'Project', icon: Rocket01Icon },
                    { value: '/config', label: 'Configuration', icon: Settings02Icon }
                ]
                },
                {
                label: 'Projects',
                children: [
                    { value: '/buttons', label: 'Buttons' },
                    { value: '/overlays', label: 'Overlays' }
                ]
                }
            ]}
            defaultOpen={[0]}
            defaultActive="/"
            onSelect={(value) => navigate(value)}
            color="#f5f5f5"
            accentColor="#f5f5f5"
            lineColor="#3f3f46"
            width={240}
            rowHeight={36}
            indent={40}
            trunk={14}
            radius={10}
            lineWidth={1.5}
            fontSize={14}
            drawDuration={400}
            foldDuration={300}
            />
        </div>
    </>
  );
}

export default Navbar;