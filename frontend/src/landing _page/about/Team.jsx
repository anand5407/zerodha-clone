import React from "react";

export default function Team() {
  return (
    <div className="container mt-5 mb-5">
      <h1 className="text-center mb-5">About Creator</h1>

      <div className="row align-items-center">
        <div className="col-2"></div>

        {/* Profile Section */}
        <div className="col-md-4 text-center">
          <img
            className="mt-3"
            src="/DSC_8906.JPG"
            alt="Anand Mishra"
            style={{
              height: "200px",
              width: "200px",
              border: "3px solid #387ed1",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />

          <h4 className="mt-4 mb-1 fw-semibold">Anand Mishra</h4>

          <p
            className="mb-1"
            style={{
              color: "#666",
              fontSize: "15px",
            }}
          >
            Full Stack Developer
          </p>

          <p
            className="mb-0"
            style={{
              color: "#999",
              fontSize: "14px",
            }}
          >
            Creator & Developer
          </p>
        </div>

        {/* About Me Section */}
        <div className="col-md-4 mt-5 mt-md-0">
          <p
            style={{
              lineHeight: "1.8",
              color: "#555",
              textAlign: "justify",
            }}
          >
            Hi, I'm Anand Mishra, a Computer Science and Engineering graduate
            and a passionate Full Stack Developer. I enjoy building modern,
            responsive, and user-friendly web applications using technologies
            such as React.js, Node.js, Express.js, MongoDB, and Java.
          </p>

          <p
            style={{
              lineHeight: "1.8",
              color: "#555",
              textAlign: "justify",
            }}
          >
            I created this trading platform as a full-stack project to
            understand how real-world financial applications are designed. The
            project focuses on providing a clean user interface along with
            features such as portfolio management, order handling, and an
            interactive trading experience.
          </p>

          <p
            style={{
              lineHeight: "1.8",
              color: "#555",
              textAlign: "justify",
            }}
          >
            I believe in learning by building real projects and continuously
            improving my development skills. My goal is to create reliable
            applications while exploring new technologies and solving practical
            problems through code.
          </p>
          <i className="fa-brands fa-instagram p-3"></i>
          <i className="fa-brands fa-facebook p-3"></i>
          <i className="fa-brands fa-linkedin-in p-3"></i>
          <i className="fa-brands fa-square-x-twitter p-3"></i>
        </div>

        <div className="col-2"></div>
      </div>
    </div>
  );
}
