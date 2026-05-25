import akashiPlazaBackground from '../assets/images/plaza/akashi-plaza-bg.png';

export default function GateHome({ onEnter }) {
  return (
    <main
      className="gate-home"
      style={{ '--gate-cover-image': `url(${akashiPlazaBackground})` }}
    >
      <section className="gate-home__content" aria-label="线上阿卡西之门入口">
        <p className="gate-home__subtitle">线上阿卡西之门</p>
        <h1>AKASHI GATE</h1>
        <p className="gate-home__copy">进入人类创造力的五重现场</p>
        <button type="button" onClick={onEnter}>
          ENTER
        </button>
      </section>
    </main>
  );
}
