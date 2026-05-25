import { useEffect, useRef, useState } from 'react';
import { sceneAnimationDefaults } from '../config/animations.js';
import { getExhibitByHotspot } from '../config/exhibits.js';

export default function SceneView({ space, onBack }) {
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [isPanelClosing, setIsPanelClosing] = useState(false);
  const [isHotspotRevealed, setIsHotspotRevealed] = useState(false);
  const [ripplingHotspotId, setRipplingHotspotId] = useState(null);
  const [isLeaving, setIsLeaving] = useState(false);
  const [failedHeroImages, setFailedHeroImages] = useState({});
  const rippleTimerRef = useRef(null);
  const panelTimerRef = useRef(null);

  const closeHotspot = () => {
    setIsPanelClosing(true);
    window.clearTimeout(panelTimerRef.current);
    panelTimerRef.current = window.setTimeout(() => {
      setActiveHotspot(null);
      setIsHotspotRevealed(false);
      setIsPanelClosing(false);
    }, 300);
  };

  const handleHotspotClick = (hotspot) => {
    window.clearTimeout(rippleTimerRef.current);
    window.clearTimeout(panelTimerRef.current);
    setRipplingHotspotId(hotspot.id);
    setIsPanelClosing(false);
    setIsHotspotRevealed(false);
    setActiveHotspot(hotspot);
    rippleTimerRef.current = window.setTimeout(() => {
      setRipplingHotspotId(null);
    }, 520);
  };

  const handleBack = () => {
    if (isLeaving) {
      return;
    }

    setIsLeaving(true);
    window.setTimeout(onBack, 520);
  };

  const activeExhibit = activeHotspot
    ? getExhibitByHotspot(space.id, activeHotspot.id)
    : null;
  const activeHeroImage =
    activeExhibit?.heroImage && !failedHeroImages[`${space.id}:${activeHotspot?.id}`]
      ? activeExhibit.heroImage
      : null;
  const imageStyle = (image) => ({ backgroundImage: `url(${image})` });
  const sceneStyle = {
    '--scene-accent': space.themeColor,
    '--scene-bg-scale-from': sceneAnimationDefaults.backgroundScaleFrom,
    '--scene-bg-scale-to': sceneAnimationDefaults.backgroundScaleTo,
    '--scene-bg-drift-duration': sceneAnimationDefaults.backgroundDriftDuration,
    '--scene-hotspot-breath-duration': sceneAnimationDefaults.hotspotBreathDuration,
    '--scene-fade-duration': sceneAnimationDefaults.transitionFadeDuration,
    '--scene-return-duration': sceneAnimationDefaults.returnZoomDuration,
    '--scene-return-scale': sceneAnimationDefaults.returnZoomScale,
    '--scene-guide-hotspot-fade-duration': `${sceneAnimationDefaults.sceneGuideHotspotFadeDuration}ms`,
    '--scene-guide-hotspot-stagger': `${sceneAnimationDefaults.sceneGuideHotspotStagger}ms`,
  };

  useEffect(
    () => () => {
      window.clearTimeout(rippleTimerRef.current);
      window.clearTimeout(panelTimerRef.current);
    },
    [],
  );

  useEffect(() => {
    setActiveHotspot(null);
    setIsPanelClosing(false);
    setIsHotspotRevealed(false);
    setRipplingHotspotId(null);
  }, [space.id]);

  return (
    <main
      className={`scene-page ${space.themeClass} ${isLeaving ? 'scene-page--leaving' : ''}`}
      style={sceneStyle}
    >
      <section
        className={`scene-stage ${space.backgroundImage ? 'scene-stage--with-image' : ''} ${
          sceneAnimationDefaults.sceneGuideEnabled ? 'scene-stage--guide-enabled' : ''
        }`}
        aria-label={space.name}
      >
        <div className="scene-layer scene-layer--background" aria-hidden="true">
          {space.backgroundImage ? (
            <div
              className="scene-image-layer scene-image-layer--background"
              style={imageStyle(space.backgroundImage)}
            />
          ) : null}
        </div>
        <div className="scene-layer scene-layer--midground" aria-hidden="true">
          {!space.backgroundImage ? <div className="scene-visual-placeholder" /> : null}
          {space.midgroundImage ? (
            <div
              className="scene-image-layer scene-image-layer--midground"
              style={imageStyle(space.midgroundImage)}
            />
          ) : null}
        </div>
        <div className="scene-layer scene-layer--foreground" aria-hidden="true">
          {space.foregroundImage ? (
            <div
              className="scene-image-layer scene-image-layer--foreground"
              style={imageStyle(space.foregroundImage)}
            />
          ) : null}
        </div>
        <div className="scene-layer scene-layer--effects" aria-hidden="true">
          {space.effectImage ? (
            <div
              className="scene-image-layer scene-image-layer--effect"
              style={imageStyle(space.effectImage)}
            />
          ) : null}
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="scene-layer scene-layer--hotspots" aria-label="空间热点">
          <div
            className="scene-hotspot-field scene-hotspot-field--visible"
          >
            {space.hotspots.map((hotspot, index) => (
              <button
                key={hotspot.id}
                type="button"
                className={`scene-hotspot ${
                  ripplingHotspotId === hotspot.id ? 'scene-hotspot--rippling' : ''
                }`}
                style={{
                  left: `${hotspot.x}%`,
                  top: `${hotspot.y}%`,
                  '--hotspot-guide-delay': `${index * sceneAnimationDefaults.sceneGuideHotspotStagger}ms`,
                }}
                onClick={() => handleHotspotClick(hotspot)}
                aria-label={hotspot.label}
              >
                <span />
              </button>
            ))}
          </div>
        </div>
        <div className="scene-layer scene-layer--ui">
          <div className="scene-copy">
            <p className="scene-copy__eyebrow">
              {space.order} / {space.englishName}
            </p>
            <h1>{space.name}</h1>
            {space.guideText ? <p className="scene-copy__guide">{space.guideText}</p> : null}
            <p className="scene-copy__description">{space.description}</p>
          </div>

          <button type="button" onClick={handleBack}>
            返回广场
          </button>
        </div>

        {activeHotspot ? (
          <div
            className={`hotspot-panel ${
              activeHeroImage ? 'hotspot-panel--with-image' : 'hotspot-panel--text-only'
            } ${isPanelClosing ? 'hotspot-panel--closing' : ''}`}
            role="dialog"
            aria-label={activeExhibit?.title ?? activeHotspot.label}
          >
            <button
              type="button"
              className="hotspot-panel__close"
              onClick={closeHotspot}
              aria-label="关闭导览卡片"
            >
              ×
            </button>
            {activeHeroImage ? (
              <div className="hotspot-panel__media" aria-hidden="true">
                <img
                  className="hotspot-panel__image"
                  src={activeHeroImage}
                  alt=""
                  onError={() =>
                    setFailedHeroImages((current) => ({
                      ...current,
                      [`${space.id}:${activeHotspot.id}`]: true,
                    }))
                  }
                />
              </div>
            ) : null}
            <div className="hotspot-panel__content">
              <p className="hotspot-panel__eyebrow">{activeHotspot.type}</p>
              <h2>{activeExhibit?.title ?? activeHotspot.label}</h2>
              <p className="hotspot-panel__subtitle">
                {activeExhibit?.subtitle ?? activeHotspot.actionText}
              </p>
              <p className="hotspot-panel__body">
                {activeExhibit?.body ?? activeHotspot.description ?? activeHotspot.content}
              </p>
              <p className="hotspot-panel__fact">{activeExhibit?.fact}</p>
              {activeExhibit?.demoUrl ? (
                <a
                  className="hotspot-panel__demo-link"
                  href={activeExhibit.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  体验作品 Demo
                </a>
              ) : null}
            </div>
          </div>
        ) : null}
      </section>
    </main>
  );
}
