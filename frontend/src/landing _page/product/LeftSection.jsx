import React from "react";

export default function LeftSection({ data }) {
  return (
    <div className="container my-5">
      <div className="row align-items-center justify-content-between">
        {/* Content */}
        <div className="col-12 col-lg-5 mb-4 mb-lg-0">
          <h2 className="mb-3">{data.name}</h2>

          <p className="text-secondary mb-4">{data.desc}</p>

          <div>
            <a href={data.tryDemo} className="me-4 text-decoration-none">
              Try demo
            </a>

            <a href={data.lernMore} className="text-decoration-none">
              Learn More
            </a>
          </div>
        </div>

        {/* Image */}
        <div className="col-12 col-lg-6 text-center">
          <img
            src={data.imageUrl}
            alt={data.name}
            className="img-fluid"
            style={{ maxHeight: "350px" }}
          />
        </div>
      </div>
    </div>
  );
}
