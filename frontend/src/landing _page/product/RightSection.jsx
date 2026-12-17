import React from "react";

export default function RightSection({ data }) {
  return (
    <div className="container mt-5">
      <div className="row align-items-center justify-content-between">
        {/* Image */}
        <div className="col-12 col-lg-6 text-center">
          <img
            src={data.imageUrl}
            alt={data.name}
            className="img-fluid"
            style={{ maxHeight: "350px" }}
          />
        </div>

        {/* Content */}
        <div className="col-12 col-lg-5 mt-4 mt-lg-0">
          <h2 className="mb-3">{data.name}</h2>

          <p className="text-secondary mb-4">{data.desc}</p>

          <div className="mb-4">
            <a href={data.tryDemo} className="me-4 text-decoration-none">
              Try demo
            </a>

            <a href={data.lernMore} className="text-decoration-none">
              Learn More
            </a>
          </div>

          <div>
            <a href={data.playStoreLink} className="me-2">
              <img
                src="/googlePlayBadge.svg"
                alt="Google Play"
                style={{ height: "40px" }}
              />
            </a>

            <a href={data.appStoreLink}>
              <img
                src="/appstoreBadge.svg"
                alt="App Store"
                style={{ height: "40px" }}
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
