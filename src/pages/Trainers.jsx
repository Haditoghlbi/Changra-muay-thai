import Yadong from "../assets/Yadong.webp";
import jessica from "../assets/jessica.avif";
import Trump from "../assets/Trump.jpg";

function Trainers() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="text-center mb-5">
          <h2>Our Professional Trainers</h2>
          <p className="text-light-custom mt-3">
            Meet the experienced coaches who guide our students and fighters
            in the art of Muay Thai.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card custom-card h-100">
              <img src={Yadong} alt="Coach Yadong" className="trainer-img card-img-top" />
              <div className="card-body text-center">
                <h5 className="card-title">Coach Yadong</h5>
                <p className="card-text">
                  Former professional Muay Thai fighter with over 50 fights
                  and 10 years of coaching experience.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card custom-card h-100">
              <img src={jessica} alt="Coach jessica" className="trainer-img card-img-top" />
              <div className="card-body text-center">
                <h5 className="card-title">Coach jessica</h5>
                <p className="card-text">
                  Specialist in striking technique, conditioning,
                  and fighter preparation.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card custom-card h-100">
              <img src={Trump} alt="Coach Trump" className="trainer-img card-img-top" />
              <div className="card-body text-center">
                <h5 className="card-title">Coach Trump</h5>
                <p className="card-text">
                  Expert trainer focused on pad work,
                  fight strategy, and advanced combinations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Trainers;