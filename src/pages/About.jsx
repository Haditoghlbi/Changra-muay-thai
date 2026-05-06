function About() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="text-center mb-5">
          <h2>About Changra Muay Thai</h2>
          <p className="text-light-custom mt-3">
            A professional Muay Thai gym focused on authentic training, discipline,
            strength, and long-term fighter development.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-lg-7">
            <div className="form-box h-100">
              <h3>Who We Are</h3>
              <p className="text-light-custom mt-3">
                Changra Muay Thai is a professional training gym dedicated to teaching
                authentic Thai boxing in a disciplined and motivating environment.
              </p>
              <p className="text-light-custom">
                Our mission is to help students build strength, confidence, endurance,
                and technical skill through structured and high-quality training.
              </p>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="form-box h-100">
              <h3>Our Philosophy</h3>
              <ul className="mt-3 text-light-custom">
                <li className="mb-2">Respect and discipline</li>
                <li className="mb-2">Strong physical conditioning</li>
                <li className="mb-2">Authentic Muay Thai techniques</li>
                <li className="mb-2">Continuous fighter development</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-12">
            <div className="form-box">
              <h3>Our History</h3>
              <p className="text-light-custom mt-3">
                Founded with the goal of sharing the art of Muay Thai, Changra Muay Thai
                welcomes beginners, fitness enthusiasts, and professional fighters who
                want to improve their skills.
              </p>
              <p className="text-light-custom">
                Whether your goal is fitness, self-discipline, or competition, our gym
                is built to help you grow with purpose and consistency.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;