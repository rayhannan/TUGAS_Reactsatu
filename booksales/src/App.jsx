import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="container">

        {/* Header */}
        <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 mb-4 border-bottom">
          <div className="col-md-3 mb-2 mb-md-0">
            <a
              href="/"
              className="d-inline-flex align-items-center link-body-emphasis text-decoration-none"
            >
              <i
                className="fa-solid fa-book fa-2xl"
                style={{ color: "#74C0FC" }}
              ></i>
              <span className="fs-4 mx-2" style={{ color: "#ef0c0c" }}>
                BookSales
              </span>
            </a>
          </div>

          <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
            <li><a href="#" className="nav-link px-2">Home</a></li>
            <li><a href="#" className="nav-link px-2">Book</a></li>
            <li><a href="#" className="nav-link px-2">Team</a></li>
            <li><a href="#" className="nav-link px-2">Contact</a></li>
          </ul>

          <div className="col-md-3 text-end">
            <button type="button" className="btn btn-outline-primary me-2">
              Login
            </button>
            <button type="button" className="btn btn-primary">
              Register
            </button>
          </div>
        </header>

        {/* Hero */}
        <div className="container my-5">
          <div className="row p-4 pb-0 pe-lg-0 pt-lg-5 align-items-center rounded-3 border shadow-lg">

            <div className="col-lg-7 p-3 p-lg-5 pt-lg-3">
              <h1 className="display-4 fw-bold lh-1 text-body-emphasis">
                Automic Habbit: Perubahan kecil dengan hasil yang luar biasa
              </h1>
              <p className="lead">
                Cara mudah dan terbukti untuk membuat kebiasaan baik dan menghilangkan kebiasaan buruk
              </p>

              <div className="d-grid gap-2 d-md-flex justify-content-md-start mb-4 mb-lg-3">
                <button type="button" className="btn btn-primary btn-lg px-4 me-md-2 fw-bold">
                  Buy Now
                </button>
                <button type="button" className="btn btn-outline-secondary btn-lg px-4">
                  Detail
                </button>
              </div>
            </div>

            <div className="col-lg-4 offset-lg-1 p-0 overflow-hidden shadow-lg">
              <img
                className="rounded-lg-3 mb-3"
                src="https://picsum.photos/400/300"
                alt="Lorem Ipsum"
                width="100%"
              />
              <img
                className="rounded-lg-3"
                src="bootstrap-docs.png"
                alt=""
                width="720"
              />
            </div>

            {/* Product List Section */}
            <section className="py-5 text-center container">
              <div className="row py-lg-5">
                <div className="col-lg-6 col-md-8 mx-auto">
                  <h1 className="fw-light">Album example</h1>
                  <p className="lead text-body-secondary">
                    Something short and leading about the collection below—its contents,
                    the creator, etc.
                  </p>
                  <p>
                    <a href="#" className="btn btn-primary my-2 m-2">Views</a>
                    <a href="#" className="btn btn-secondary my-2">Detail</a>
                  </p>
                </div>
              </div>
            </section>

            {/* Cards */}
            <div className="album py-5 bg-body-tertiary">
              <div className="container">
                <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">

                  {[...Array(9)].map((_, i) => (
                    <div className="col" key={i}>
                      <div className="card shadow-sm">

                        <svg
                          className="bd-placeholder-img card-img-top"
                          width="100%"
                          height="225"
                          xmlns="http://www.w3.org/2000/svg"
                          role="img"
                          preserveAspectRatio="xMidYMid slice"
                          aria-label="Placeholder: Thumbnail"
                        >
                          <title>Placeholder</title>
                          <rect width="100%" height="100%" fill="#55595c"></rect>
                          <text x="50%" y="50%" fill="#eceeef" dy=".3em">
                            Thumbnail
                          </text>
                        </svg>

                        <div className="card-body">
                          <p className="card-text">
                            This is a wider card with supporting text below
                            as a natural lead-in to additional content.
                          </p>

                          <div className="d-flex justify-content-between align-items-center">
                            <div className="btn-group">
                              <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                              <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                            </div>
                            <small className="text-body-secondary">9 mins</small>
                          </div>

                        </div>
                      </div>
                    </div>
                  ))}

                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="container">
          <footer className="d-flex flex-wrap justify-content-between align-items-center py-3 my-4 border-top">
            <p className="col-md-4 mb-0 text-body-secondary">&copy; 2025 Company, Inc</p>

            <a
              href="/"
              className="col-md-4 d-flex align-items-center justify-content-center mb-3 mb-md-0 me-md-auto link-body-emphasis text-decoration-none"
              aria-label="Bootstrap"
            >
              <svg className="bi me-2" width="40" height="32" aria-hidden="true">
                <use xlinkHref="#bootstrap"></use>
              </svg>
            </a>

            <ul className="nav col-md-4 justify-content-end">
              <li className="nav-item"><a href="#" className="nav-link px-2 text-body-secondary">Home</a></li>
              <li className="nav-item"><a href="#" className="nav-link px-2 text-body-secondary">Features</a></li>
              <li className="nav-item"><a href="#" className="nav-link px-2 text-body-secondary">Pricing</a></li>
              <li className="nav-item"><a href="#" className="nav-link px-2 text-body-secondary">FAQs</a></li>
              <li className="nav-item"><a href="#" className="nav-link px-2 text-body-secondary">About</a></li>
            </ul>
          </footer>
        </div>

      </div>
    </>
  );
}

export default App;
