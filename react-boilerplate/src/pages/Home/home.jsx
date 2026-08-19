import SideRays from './sideRays.jsx';
import Button from '../../components/button';
import ampulheta from '../../assets/ampulheta.png';
import './home.css';

const Home = () => (
  <main className="home-hero" id="home">
    <SideRays
      speed={1.7}
      rayColor1="#ceceff"
      rayColor2="#264bbd"
      intensity={2.6}
      spread={1.7}
      origin="top-right"
      tilt={36}
      saturation={1.15}
      blend={0.81}
      falloff={1.7}
      opacity={0.85}
    />
    <div className="home-hero-content">
      <section className="home-copy" aria-labelledby="home-title">
        <p className="home-eyebrow">Desenvolvimento digital</p>
        <h1 id="home-title">Ideias que encontram o seu tempo.</h1>
        <p className="home-subtitle">
          Criamos experiências web e mobile com estratégia, design e tecnologia
          para transformar possibilidades em resultados.
        </p>
        <Button>Conheça nosso trabalho</Button>
      </section>

      <div className="hourglass" aria-label="Ampulheta" role="img">
        <img src={ampulheta} alt="Ampulheta" className="hourglass-image" />
        <span className="hourglass-caption">Seu próximo momento começa agora.</span>
      </div>
    </div>
  </main>
);

export default Home