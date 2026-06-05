import pfp from "../assets/Jambs.png";

function Hero() {
  return (
    <section className="hero card">

      <img src={pfp} alt="Ruth Paula Jambalos" />

      <div className="hero-content">

        <h1>Ruth Paula Jambalos</h1>

        <p className="role">
          Aspiring Web Developer
        </p>

        <div className="info-grid">
          <div>📧 Jambalosruth@gmail.com</div>
          <div>📱 09974871203</div>
          <div>📍 Caloocan City</div>
        </div>

      </div>

    </section>
  );
}

export default Hero;