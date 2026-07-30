import React from "react";

function Footer() {
    return (
        <>
            <footer
                className="mt-5"
                style={{
                    backgroundColor: "#f8f9fa",
                    color: "#333",
                    borderTop: "1px solid #ddd"
                }}
            >

                {/* Social Media */}
                <section
                    className="d-flex justify-content-center justify-content-lg-between p-4"
                    style={{ borderBottom: "1px solid #ddd" }}
                >

                    <div className="d-none d-lg-block">
                        <span>Connect with Canvas Corner on social media:</span>
                    </div>

                    <div>
                        <a href="#" className="me-4 text-white">
                            <i className="fab fa-facebook-f"></i>
                        </a>

                        <a href="#" className="me-4 text-white">
                            <i className="fab fa-instagram"></i>
                        </a>

                        <a href="#" className="me-4 text-white">
                            <i className="fab fa-twitter"></i>
                        </a>

                        <a href="#" className="me-4 text-white">
                            <i className="fab fa-pinterest"></i>
                        </a>

                        <a href="#" className="text-white">
                            <i className="fab fa-youtube"></i>
                        </a>
                    </div>

                </section>

                {/* Footer Links */}
                <section>
                    <div className="container text-center text-md-start mt-5">

                        <div className="row mt-3">

                            {/* Company */}
                            <div className="col-md-3 col-lg-4 col-xl-3 mx-auto mb-4">

                                <h5 className="text-uppercase fw-bold mb-4">
                                    🎨 Canvas Corner
                                </h5>

                                <p>
                                    Canvas Corner is your destination for beautiful handmade
                                    paintings, modern artwork, landscape paintings, abstract art,
                                    portraits, and customized canvas creations.
                                </p>

                            </div>

                            {/* Paintings */}
                            <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4">

                                <h6 className="text-uppercase fw-bold mb-4">
                                    Paintings
                                </h6>

                                <p>Landscape Art</p>
                                <p>Abstract Art</p>
                                <p>Portrait Paintings</p>
                                <p>Nature Collection</p>

                            </div>

                            {/* Quick Links */}
                            <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">

                                <h6 className="text-uppercase fw-bold mb-4">
                                    Quick Links
                                </h6>

                                <p>Home</p>
                                <p>Gallery</p>
                                <p>About Us</p>
                                <p>Contact</p>

                            </div>

                            {/* Contact */}
                            <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">

                                <h6 className="text-uppercase fw-bold mb-4">
                                    Contact Us
                                </h6>

                                <p>
                                    <i className="fas fa-home me-2"></i>
                                    Kolhapur, Maharashtra, India
                                </p>

                                <p>
                                    <i className="fas fa-envelope me-2"></i>
                                    canvascorner@gmail.com
                                </p>

                                <p>
                                    <i className="fas fa-phone me-2"></i>
                                    +91 98765 43210
                                </p>

                                <p>
                                    <i className="fas fa-palette me-2"></i>
                                    Handmade Paintings & Canvas Art
                                </p>

                            </div>

                        </div>

                    </div>
                </section>

                {/* Copyright */}
                <div
                    className="text-center p-3"
                    style={{ backgroundColor: "#111" }}
                >
                    © 2026 <strong>Canvas Corner</strong>. All Rights Reserved.
                </div>

            </footer>
        </>
    );
}

export default Footer;
