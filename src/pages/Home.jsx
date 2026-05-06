import { Link } from "react-router-dom";
import logo from "../assets/logo.jpg";

function Home() {
  return (
    <>
      <section
        className="hero-section d-flex align-items-center text-white"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.75)), url(${logo})`,
        }}
      >
        <div className="container text-center">
          <h1 className="display-4 fw-bold">Train Like a Warrior</h1>
          <p className="lead mt-3">
            Professional Muay Thai training for beginners, fitness enthusiasts, and fighters.
          </p>
          <Link to="/contact" className="btn btn-danger btn-lg mt-3">
            Join the Gym
          </Link>
        </div>
      </section>

      <section className="page-section">
        <div className="container text-center">
          <h2>About Changra Muay Thai</h2>
          <p className="text-light-custom mt-3">
            Changra Muay Thai is a professional training gym dedicated to authentic Thai boxing.
            Our programs focus on discipline, strength, confidence, and fighter development.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <h2 className="text-center mb-4">Training Programs</h2>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card custom-card h-100">
                <div className="card-body text-center">
                  <h5 className="card-title">Beginner Classes</h5>
                  <p className="card-text">
                    Learn Muay Thai fundamentals including stance, movement, strikes, and defense.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card custom-card h-100">
                <div className="card-body text-center">
                  <h5 className="card-title">Fighter Training</h5>
                  <p className="card-text">
                    Advanced training for competition fighters with sparring, pad work, and conditioning.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card custom-card h-100">
                <div className="card-body text-center">
                  <h5 className="card-title">Private Coaching</h5>
                  <p className="card-text">
                    One-on-one coaching sessions to improve technique, strategy, and fitness.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section text-center">
        <div className="container">
          <h2>Ready to Start Training?</h2>
          <p className="text-light-custom mt-3">
            Join Changra Muay Thai and train with experienced coaches in a strong, disciplined environment.
          </p>
          <Link to="/contact" className="btn btn-danger mt-3">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;