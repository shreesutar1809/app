import React from "react";

function Contact() {
  return (
    <>
      <section
        className="py-5"
        style={{ background: "linear-gradient(to right,#fffaf0,#f8f9fa)" }}
      >
        <div className="container">

          <div className="text-center mb-5">
            <h5 className="text-warning fw-bold">CONTACT CANVAS CORNER</h5>
            <h1 className="display-4 fw-bold">
              Let's Create Something Beautiful Together
            </h1>

            <p
              className="text-muted mx-auto"
              style={{ maxWidth: "700px" }}
            >
              Have questions about our paintings or want a custom artwork?
              We'd love to hear from you. Our team is always ready to help you
              choose the perfect canvas for your home or office.
            </p>
          </div>

          <div className="row align-items-center">

            <div className="col-lg-6 mb-4">

              <img
                src="https://images.unsplash.com/photo-1513364776144-60967b0f800f"
                alt="Canvas Corner"
                className="img-fluid rounded-4 shadow-lg"
              />

            </div>

            <div className="col-lg-6">

              <div className="card shadow border-0 rounded-4 p-4">

                <h2 className="fw-bold mb-4">
                  Get In Touch
                </h2>

                <div className="d-flex mb-4">

                  <div className="me-3 fs-2">
                    📍
                  </div>

                  <div>
                    <h5>Our Gallery</h5>
                    <p className="text-muted mb-0">
                      Kolhapur, Maharashtra, India
                    </p>
                  </div>

                </div>

                <div className="d-flex mb-4">

                  <div className="me-3 fs-2">
                    📞
                  </div>

                  <div>
                    <h5>Call Us</h5>
                    <p className="mb-0">
                      +91 98765 43210
                    </p>
                  </div>

                </div>

                <div className="d-flex mb-4">

                  <div className="me-3 fs-2">
                    📧
                  </div>

                  <div>
                    <h5>Email</h5>
                    <p className="mb-0">
                      canvascorner@gmail.com
                    </p>
                  </div>

                </div>

                <hr />
                                <form>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Full Name
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Email Address
                    </label>

                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      className="form-control"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Message
                    </label>

                    <textarea
                      className="form-control"
                      rows="5"
                      placeholder="Tell us about the painting you're looking for..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-warning btn-lg w-100 rounded-pill"
                  >
                    🎨 Send Message
                  </button>

                </form>

                <div className="text-center mt-4">

                  <h5 className="fw-bold">
                    Follow Canvas Corner
                  </h5>

                  <div className="mt-3">

                    <a href="#" className="btn btn-outline-dark rounded-circle me-2">
                      📷
                    </a>

                    <a href="#" className="btn btn-outline-primary rounded-circle me-2">
                      👍
                    </a>

                    <a href="#" className="btn btn-outline-danger rounded-circle me-2">
                      ▶
                    </a>

                    <a href="#" className="btn btn-outline-info rounded-circle">
                      💬
                    </a>

                  </div>

                </div>

              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;