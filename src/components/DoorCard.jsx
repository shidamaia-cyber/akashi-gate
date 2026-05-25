const doorPositions = [
  'door-card--far-left',
  'door-card--left',
  'door-card--center',
  'door-card--right',
  'door-card--far-right',
];

export default function DoorCard({
  space,
  position,
  mapArea,
  isOpening,
  isDisabled,
  doorImage,
  onSelect,
}) {
  const mapAreaStyle = mapArea
    ? {
        '--door-x': `${mapArea.x}%`,
        '--door-y': `${mapArea.y}%`,
        '--door-width': `${mapArea.width}%`,
        '--door-height': `${mapArea.height}%`,
      }
    : {};
  const imageStyle = doorImage ? { '--door-image': `url(${doorImage})` } : {};

  return (
    <button
      type="button"
      className={`door-card ${doorPositions[position] ?? ''} ${
        isOpening ? 'door-card--opening' : ''
      }`}
      onClick={() => onSelect(space.id)}
      disabled={isDisabled}
      aria-label={`进入${space.name}`}
      style={{ ...mapAreaStyle, ...imageStyle }}
    >
      {doorImage ? <span className="door-card__image" aria-hidden="true" /> : null}
      <span className="door-card__depth" aria-hidden="true" />
      <span className="door-card__mist" aria-hidden="true" />
      <span className="door-card__surface" aria-hidden="true" />
      <span className="door-card__label">
        <span className="door-card__order">{space.order}</span>
        <span className="door-card__name">{space.name}</span>
      </span>
    </button>
  );
}
