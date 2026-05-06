function Programs() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="text-center mb-5">
          <h2>Our Training Programs</h2>
          <p className="text-light-custom mt-3">
            We offer programs for all levels, from beginners learning the basics
            to competitive fighters preparing for the ring.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-md-6 col-lg-3">
            <div className="card custom-card h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Beginner Classes</h5>
                <p className="card-text">
                  Learn the fundamentals of Muay Thai including basic strikes,
                  stance, movement, balance, and defense.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="card custom-card h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Fighter Training</h5>
                <p className="card-text">
                  Advanced training focused on conditioning, sparring,
                  pad work, and fight preparation for competitions.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="card custom-card h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Private Coaching</h5>
                <p className="card-text">
                  One-on-one training with professional coaches to improve
                  technique, strategy, and overall performance.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="card custom-card h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Kids Program</h5>
                <p className="card-text">
                  Fun and safe training designed for children to learn
                  Muay Thai fundamentals, discipline, and confidence.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <div className="form-box">
            <h3 className="text-center mb-4">Weekly Training Schedule</h3>

            <div className="table-responsive">
              <table className="table table-dark table-bordered align-middle text-center mb-0">
                <thead>
                  <tr>
                    <th>Day</th>
                    <th>Time</th>
                    <th>Program</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Monday</td>
                    <td>6 PM - 8 PM</td>
                    <td>Beginner & Fighter Training</td>
                  </tr>
                  <tr>
                    <td>Tuesday</td>
                    <td>5 PM - 6 PM</td>
                    <td>Kids Program</td>
                  </tr>
                  <tr>
                    <td>Wednesday</td>
                    <td>6 PM - 8 PM</td>
                    <td>Beginner & Fighter Training</td>
                  </tr>
                  <tr>
                    <td>Thursday</td>
                    <td>5 PM - 6 PM</td>
                    <td>Kids Program</td>
                  </tr>
                  <tr>
                    <td>Friday</td>
                    <td>6 PM - 8 PM</td>
                    <td>Fighter Training</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Programs;