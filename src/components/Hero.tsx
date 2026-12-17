import Art from './Art';
import Footer from './Footer';
import Section from './Section';
import logo from '../assets/logo.svg';
import eyeBall from '../assets/eye-ball.svg';
import eyeLid from '../assets/eye-lid.svg';
import rays from '../assets/hero-rays.svg';
import phone from '../assets/hero-phone.png';
import cube from '../assets/hero-cube.png';
import cubes from '../assets/hero-cubes.png';
import pillar from '../assets/hero-pillar.png';
import stairs from '../assets/hero-stairs.png';
import arrow from '../assets/arrow-down.svg';

const menu = ['Sign In', 'Legal', 'Licenses', 'Security', 'Careers', 'Press', 'Support', 'Status', 'Codeblog'];

export default function Hero() {
  return (
    <Section id="hero" height={692} label="Cash App">
      <Art className="hero__rays" src={rays} x={0} y={-275} />

      <header className="hero__header">
        <a className="hero__logo" href="#hero" aria-label="Cash App home">
          <img src={logo} alt="" />
        </a>
        <nav className="hero__menu">
          {menu.map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`}>
              {item}
            </a>
          ))}
        </nav>
        <button type="button" className="hero__eye" aria-label="Accessibility options">
          <img className="hero__eye-ball" src={eyeBall} alt="" />
          <img className="hero__eye-lid" src={eyeLid} alt="" />
        </button>
      </header>

      <h1 className="visually-hidden">Cash App</h1>
      <svg className="hero__word" viewBox="0 0 1366 692" aria-hidden="true">
        <text x="349" y="345" textLength="652" lengthAdjust="spacingAndGlyphs">CASH</text>
      </svg>
      <Art className="hero__phone" src={phone} x={495} y={142} w={370} h={453.08} />
      <svg className="hero__word" viewBox="0 0 1366 692" aria-hidden="true">
        <text x="430" y="501" textLength="490" lengthAdjust="spacingAndGlyphs">APP</text>
      </svg>

      <Art src={cube} x={228} y={50} w={74} h={73.21} />
      <Art src={cubes} x={208} y={449} w={188} h={176.48} />
      <Art className="hero__pillar" src={pillar} x={828} y={449} w={280} h={329.88} />
      <Art src={stairs} x={1022} y={50} w={200} h={260.9} />

      <Footer theme="dark">
        <a className="hero__arrow" href="#payments" aria-label="Scroll to Payments">
          <img src={arrow} alt="" />
        </a>
      </Footer>
    </Section>
  );
}
