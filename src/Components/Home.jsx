import React from "react";

function Home() {
  return (
    <>
      <div
        id="carouselExampleFade"
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
      >
        {/* Indicators */}
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#carouselExampleFade"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>

          <button
            type="button"
            data-bs-target="#carouselExampleFade"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>

          <button
            type="button"
            data-bs-target="#carouselExampleFade"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          ></button>
        </div>

        {/* Carousel Items */}
        <div className="carousel-inner">

          {/* Slide 1 */}
          <div className="carousel-item active">
            <img
              src="https://images.unsplash.com/photo-1752649937840-544584dc993b?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              className="d-block w-100"
              alt="Canvas Corner"
              style={{
                height: "650px",
                objectFit: "cover",
                filter: "brightness(50%)",
              }}
            />

            <div className="carousel-caption d-flex flex-column justify-content-center h-100">
              <h1 className="display-3 fw-bold">Canvas Corner</h1>

              <p className="fs-4">
                Where Every Canvas Tells A Beautiful Story
              </p>

            </div>
          </div>

          {/* Slide 2 */}
          <div className="carousel-item">
            <img
              src="https://images.unsplash.com/photo-1578301996581-bf7caec556c0?q=80&w=1051&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              className="d-block w-100"
              alt="Art Gallery"
              style={{
                height: "650px",
                objectFit: "cover",
                filter: "brightness(50%)",
              }}
            />

            <div className="carousel-caption d-flex flex-column justify-content-center h-100">
              <h1 className="display-4 fw-bold">
                Handmade Masterpieces
              </h1>

              <p className="fs-4">
                Premium Wall Art For Every Home
              </p>

            </div>
          </div>

          {/* Slide 3 */}
          <div className="carousel-item">
            <img
              src="https://media.istockphoto.com/id/2206975442/photo/an-eyecatching-and-colorful-artists-palette-fully-loaded-with-various-paints-and-brushes.jpg?s=2048x2048&w=is&k=20&c=m8aF_ISIgUyvhbwMq79k6yKH9mTH6I-XQVNvTw3rJ78="
              className="d-block w-100"
              alt="Modern Art"
              style={{
                height: "650px",
                objectFit: "cover",
                filter: "brightness(50%)",
              }}
            />

            <div className="carousel-caption d-flex flex-column justify-content-center h-100">
              <h1 className="display-4 fw-bold">
                Discover Creative Art
              </h1>

              <p className="fs-4">
                Bring Colours & Creativity To Your Space
              </p>

            </div>
          </div>

        </div>

        {/* Previous */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleFade"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
          <span className="visually-hidden">Previous</span>
        </button>

        {/* Next */}
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleFade"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </>
  );
}

export default Home;