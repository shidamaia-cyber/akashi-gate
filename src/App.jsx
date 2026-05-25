import { useMemo, useState } from 'react';
import GateHome from './scenes/GateHome.jsx';
import GatePlaza from './scenes/GatePlaza.jsx';
import SceneView from './scenes/SceneView.jsx';
import { akashiSpaces } from './config/spaces.js';
import { plazaAssets } from './config/plaza.js';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [activeSpaceId, setActiveSpaceId] = useState(null);
  const [hasPlayedPlazaIntro, setHasPlayedPlazaIntro] = useState(false);

  const activeSpace = useMemo(
    () => akashiSpaces.find((space) => space.id === activeSpaceId),
    [activeSpaceId],
  );

  const openPlaza = () => {
    setCurrentView('plaza');
    setActiveSpaceId(null);
  };

  const openSpace = (spaceId) => {
    setActiveSpaceId(spaceId);
    setCurrentView('space');
  };

  if (currentView === 'space' && activeSpace) {
    return <SceneView space={activeSpace} onBack={openPlaza} />;
  }

  if (currentView === 'plaza') {
    return (
      <GatePlaza
        spaces={akashiSpaces}
        assets={plazaAssets}
        playIntro={!hasPlayedPlazaIntro}
        onIntroComplete={() => setHasPlayedPlazaIntro(true)}
        onSelectSpace={openSpace}
      />
    );
  }

  return <GateHome onEnter={openPlaza} />;
}
