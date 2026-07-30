import React from "react";

function About() {
    return (
        <>
            <section className="about-section py-5">
                <div className="container">

                    <div className="text-center mb-5">
                        <h5 className="text-warning fw-bold">ABOUT CANVAS CORNER</h5>
                        <h1 className="display-4 fw-bold">
                            Where Creativity Meets Colors
                        </h1>
                        <p className="text-muted mx-auto" style={{ maxWidth: "750px" }}>
                            Canvas Corner is a destination for art lovers who appreciate
                            creativity, elegance, and handmade masterpieces. We believe every
                            painting tells a unique story and transforms every space into
                            something beautiful.
                        </p>
                    </div>

                    <div className="row align-items-center">

                        <div className="col-lg-6 mb-4">
                            <img
                                src="https://images.unsplash.com/photo-1513364776144-60967b0f800f"
                                alt="Canvas Corner"
                                className="img-fluid rounded-4 shadow-lg about-img"
                            />
                        </div>

                        <div className="col-lg-6">

                            <h2 className="fw-bold mb-3">
                                Bringing Art Into Every Home
                            </h2>

                            <p className="text-muted">
                                At <strong>Canvas Corner</strong>, we create and curate beautiful
                                canvas paintings, modern wall art, abstract artwork, and custom
                                portraits. Every piece is crafted with passion to add warmth,
                                personality, and elegance to your living space.
                            </p>

                            <p className="text-muted">
                                Whether you're decorating your home, office, café, or searching
                                for a thoughtful gift, our collection offers timeless designs
                                that inspire creativity and make every wall come alive.
                            </p>

                            <div className="row mt-4">

                                <div className="col-6 mb-3">
                                    <div className="about-box">
                                        <h5>🎨 Handmade Paintings</h5>
                                        <p>Original artwork crafted with care and creativity.</p>
                                    </div>
                                </div>

                                <div className="col-6 mb-3">
                                    <div className="about-box">
                                        <h5>🖌 Custom Portraits</h5>
                                        <p>Turn your memories into beautiful canvas art.</p>
                                    </div>
                                </div>

                                <div className="col-6 mb-3">
                                    <div className="about-box">
                                        <h5>🏡 Wall Decor</h5>
                                        <p>Modern and classic art for every interior style.</p>
                                    </div>
                                </div>

                                <div className="col-6 mb-3">
                                    <div className="about-box">
                                        <h5>🚚 Fast Delivery</h5>
                                        <p>Safe packaging and quick delivery across India.</p>
                                    </div>
                                </div>

                            </div>
                            <div className="mt-4">
                                <button className="btn btn-warning btn-lg rounded-pill px-4">
                                    Explore Gallery →
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}

            <section className="py-5 bg-light">
                <div className="container">

                    <div className="text-center mb-5">
                        <h2 className="fw-bold">Why Choose Canvas Corner?</h2>
                        <p className="text-muted">
                            We combine creativity, premium quality, and customer satisfaction
                            to deliver artwork you'll love.
                        </p>
                    </div>

                    <div className="row text-center">

                        <div className="col-md-3 mb-4">
                            <div className="about-box h-100">
                                <h1 className="text-warning">🎨</h1>
                                <h3>250+</h3>
                                <p>Unique Paintings</p>
                            </div>
                        </div>

                        <div className="col-md-3 mb-4">
                            <div className="about-box h-100">
                                <h1 className="text-warning">😊</h1>
                                <h3>500+</h3>
                                <p>Happy Customers</p>
                            </div>
                        </div>

                        <div className="col-md-3 mb-4">
                            <div className="about-box h-100">
                                <h1 className="text-warning">🚚</h1>
                                <h3>Fast</h3>
                                <p>Delivery </p>
                            </div>
                        </div>

                        <div className="col-md-3 mb-4">
                            <div className="about-box h-100">
                                <h1 className="text-warning">⭐</h1>
                                <h3>4.9/5</h3>
                                <p>Customer Rating</p>
                            </div>
                        </div>

                    </div>

                </div>
            </section>

            {/* Mission Section */}

            <section className="py-5">
                <div className="container">

                    <div className="row align-items-center">

                        <div className="col-lg-6">
                            <h2 className="fw-bold mb-3">Our Mission</h2>

                            <p className="text-muted">
                                Our mission is to make beautiful art accessible to everyone.
                                Every painting we create is inspired by imagination, emotions,
                                and the beauty of everyday life. We believe that art has the
                                power to transform spaces, inspire people, and create lasting
                                memories.
                            </p>

                            <p className="text-muted">
                                At Canvas Corner, we don't just sell paintings—we bring stories,
                                colors, and creativity into your home.
                            </p>
                        </div>

                        <div className="col-lg-6 text-center">
                            <img
                                src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b"
                                className="img-fluid rounded-4 shadow"
                                alt="Art"
                            />
                        </div>

                    </div>

                </div>
            </section>

        </>
    );
}

export default About;