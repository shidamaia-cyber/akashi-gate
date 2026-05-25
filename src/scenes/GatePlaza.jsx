import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import DoorCard from '../components/DoorCard.jsx';
import { sceneAnimationDefaults } from '../config/animations.js';

export default function GatePlaza({
  spaces,
  assets,
  playIntro,
  onIntroComplete,
  onSelectSpace,
}) {
  const [openingSpaceId, setOpeningSpaceId] = useState(null);
  const [isLightingPlaza, setIsLightingPlaza] = useState(false);
  const [energyParticles, setEnergyParticles] = useState([]);
  const frameRef = useRef(null);
  const lightingTimerRef = useRef(null);

  const handleSelectSpace = (spaceId) => {
    if (openingSpaceId) {
      return;
    }

    setOpeningSpaceId(spaceId);
    window.setTimeout(() => {
      onSelectSpace(spaceId);
    }, sceneAnimationDefaults.plazaDoorEnterDuration);
  };

  const hasPlazaBackground = Boolean(assets.plazaBackgroundImage);
  const isEnteringDoor = Boolean(openingSpaceId);
  const plazaAnimationStyle = {
    '--plaza-door-enter-duration': `${sceneAnimationDefaults.plazaDoorEnterDuration}ms`,
    '--plaza-camera-push-scale': sceneAnimationDefaults.plazaCameraPushScale,
    '--plaza-portal-expand-scale': sceneAnimationDefaults.plazaPortalExpandScale,
  };
  const shouldPlayIntro = playIntro && sceneAnimationDefaults.plazaIntroEnabled;

  const buildEnergyParticles = () =>
    Array.from({ length: sceneAnimationDefaults.plazaEnergyParticleCount }, (_, index) => {
      const progress = index / Math.max(sceneAnimationDefaults.plazaEnergyParticleCount - 1, 1);
      const side = progress - 0.5;
      const wave = Math.sin(index * 1.91) * 0.5 + Math.sin(index * 0.73) * 0.5;
      const tx = side * sceneAnimationDefaults.plazaEnergyParticleSpread + wave * 42;
      const ty =
        -sceneAnimationDefaults.plazaEnergyParticleHeight -
        (index % 9) * 11 -
        Math.abs(side) * 58;
      const size = 5 + (index % 5);

      return {
        id: `${Date.now()}-${index}`,
        tx: `${tx.toFixed(1)}px`,
        ty: `${ty.toFixed(1)}px`,
        size: `${size}px`,
        color:
          sceneAnimationDefaults.plazaEnergyParticleColors[
            index % sceneAnimationDefaults.plazaEnergyParticleColors.length
          ],
        delay: `${(index % 12) * 28}ms`,
        drift: `${(Math.sin(index * 2.17) * 18).toFixed(1)}px`,
      };
    });

  const handleLightPlaza = () => {
    if (
      isLightingPlaza ||
      openingSpaceId ||
      !sceneAnimationDefaults.plazaLightInteractionEnabled
    ) {
      return;
    }

    window.clearTimeout(lightingTimerRef.current);
    setEnergyParticles(buildEnergyParticles());
    setIsLightingPlaza(true);

    lightingTimerRef.current = window.setTimeout(() => {
      setIsLightingPlaza(false);
      setEnergyParticles([]);
    }, sceneAnimationDefaults.plazaLightDuration);
  };

  useEffect(
    () => () => {
      window.clearTimeout(lightingTimerRef.current);
    },
    [],
  );

  useEffect(() => {
    if (!shouldPlayIntro || !frameRef.current) {
      onIntroComplete?.();
      return undefined;
    }

    const frame = frameRef.current;
    const curtain = frame.querySelector('.plaza-intro-curtain');
    const englishTitle = frame.querySelector('.plaza-frame__header p');
    const chineseTitle = frame.querySelector('.plaza-frame__header h1');
    const doors = gsap.utils.toArray(frame.querySelectorAll('.door-card'));
    const timeline = gsap.timeline({
      defaults: { ease: 'power2.out' },
      onComplete: onIntroComplete,
    });

    gsap.set([englishTitle, chineseTitle], { autoAlpha: 0, y: 10 });
    gsap.set(doors, { filter: 'brightness(0.64)', opacity: 0.82 });

    timeline
      .fromTo(curtain, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.72 })
      .to(englishTitle, { autoAlpha: 1, y: 0, duration: 0.38 }, 0.58)
      .to(chineseTitle, { autoAlpha: 1, y: 0, duration: 0.42 }, 0.92)
      .to(
        doors,
        {
          filter: 'brightness(1.22)',
          boxShadow:
            '0 0 22px rgba(190, 236, 255, 0.34), inset 0 0 20px rgba(220, 248, 255, 0.16)',
          duration: sceneAnimationDefaults.plazaIntroDoorPulse,
          repeat: 1,
          yoyo: true,
          stagger: sceneAnimationDefaults.plazaIntroDoorStagger,
        },
        1.05,
      )
      .to(doors, { filter: 'brightness(1)', opacity: 1, boxShadow: 'none', duration: 0.3 }, 2);

    return () => {
      timeline.kill();
    };
  }, [onIntroComplete, shouldPlayIntro]);

  return (
    <main className="plaza-page">
      <section
        ref={frameRef}
        className={`plaza-frame ${hasPlazaBackground ? 'plaza-frame--with-image' : ''} ${
          isEnteringDoor ? 'plaza-frame--entering' : ''
        } ${shouldPlayIntro ? 'plaza-frame--intro' : ''} ${
          isLightingPlaza ? 'plaza-frame--lighting' : ''
        }`}
        style={plazaAnimationStyle}
        aria-label="阿卡西广场"
      >
        {assets.plazaBackgroundImage ? (
          <div
            className="plaza-image-layer plaza-image-layer--background"
            style={{ backgroundImage: `url(${assets.plazaBackgroundImage})` }}
            aria-hidden="true"
          />
        ) : null}
        <div className="plaza-floor" aria-hidden="true" />
        <div className="plaza-circle" aria-hidden="true" />
        <div className="plaza-particles" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="plaza-energy-particles" aria-hidden="true">
          {energyParticles.map((particle) => (
            <span
              key={particle.id}
              style={{
                '--particle-x': particle.tx,
                '--particle-y': particle.ty,
                '--particle-size': particle.size,
                '--particle-color': particle.color,
                '--particle-drift': particle.drift,
                animationDelay: particle.delay,
              }}
            />
          ))}
        </div>
        {shouldPlayIntro ? <div className="plaza-intro-curtain" aria-hidden="true" /> : null}
        {assets.lightEffectImage ? (
          <div
            className="plaza-image-layer plaza-image-layer--effect"
            style={{ backgroundImage: `url(${assets.lightEffectImage})` }}
            aria-hidden="true"
          />
        ) : null}

        <div className="plaza-frame__header">
          <p>AKASHI PLAZA</p>
          <h1>阿卡西广场</h1>
        </div>

        {sceneAnimationDefaults.plazaLightInteractionEnabled ? (
          <button
            type="button"
            className="plaza-light-button"
            onClick={handleLightPlaza}
            disabled={isLightingPlaza || isEnteringDoor}
          >
            点亮广场
          </button>
        ) : null}

        <div
          className={`door-row ${hasPlazaBackground ? 'door-row--image-map' : ''} ${
            assets.showDoorHitboxes ? 'door-row--debug-hitboxes' : ''
          } ${isEnteringDoor ? 'door-row--entering' : ''}`}
          aria-label="五扇空间之门"
        >
          {spaces.map((space, index) => (
            <DoorCard
              key={space.id}
              space={space}
              position={index}
              mapArea={assets.doorHotspots?.[index]}
              isOpening={openingSpaceId === space.id}
              isDisabled={Boolean(openingSpaceId)}
              doorImage={assets.doorImage}
              onSelect={handleSelectSpace}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
