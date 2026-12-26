import React from 'react';
import Lottie from "lottie-react";
import rocketAnimation from "../Rocket.json";

const About = () => {
  return (
    <>
      <style>{`
        .about-rocket {
          width: 90px;
          margin: 16px auto 0;
          pointer-events: none;
        }
        @media (min-width: 768px) {
          .about-details-card {
            padding-bottom: 148px !important;
          }
          .about-rocket {
            position: absolute;
            right: 12px;
            bottom: 12px;
            width: 110px;
            margin: 0;
          }
        }
        @media (min-width: 992px) {
          .about-details-card {
            padding-bottom: 1.5rem !important;
          }
          .about-rocket {
            width: 120px;
          }
          .about-details-list li:nth-last-child(-n + 2) {
            padding-right: 124px;
          }
        }
      `}</style>
      <section id="about" className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-10">
          <h2 className="text-center fw-bold mb-5 text-light" data-aos="fade-up">About Me</h2>
          
          <div className="row align-items-center">
            
            <div className="col-md-7" data-aos="fade-right">
              <h4 className="fw-bold text-primary">Who am I?</h4>
              <p className="lead text-light mt-3">
                I am a passionate <strong>Mobile Application Developer (React Native)</strong> &amp;{' '}
                <strong>Python Full Stack Developer</strong> based in Tiruppur, Tamil Nadu.
              </p>
              <p className="text-light">
                I have <strong>8 months of production experience</strong> at <strong>itboomi innovations</strong>{' '}
                (Intern: May 2026 – Aug 2026, Full-Time: Aug 2026 – Present), building and shipping{' '}
                <strong>5+ live Android &amp; iOS apps</strong> to the Google Play Store and Apple App Store.
              </p>
              <p className="text-light">
                My hands-on expertise includes{' '}
                <strong>
                  React Native CLI, React.js, TypeScript, REST APIs, Socket.IO, Firebase, and Python
                  (Django/FastAPI)
                </strong>
                . I also hold certifications in{' '}
                <strong>Python Full Stack Development (FITA Academy)</strong>,{' '}
                <strong>Oracle Cloud Infrastructure (OCI) Foundations Associate</strong>, and{' '}
                <strong>UiPath RPA Fundamentals (Naan Mudhalvan)</strong>.
              </p>
              <p className="text-light">
                Currently open to full-time Software / Mobile Application Developer roles (Immediate Joiner).
              </p>
            </div>

            <div className="col-md-5 mt-5 mt-md-0" data-aos="fade-left">

              <div className="card shadow border-0 p-4 position-relative overflow-hidden about-details-card">
                <h4 className="fw-bold text-light mb-3">Education & Details</h4>
                <ul className="list-unstyled about-details-list">
                  <li className="mb-3 d-flex align-items-center">
                    <i className="bi bi-mortarboard-fill text-primary fs-4 me-3"></i>
                    <div>
                      <strong className="text-light">B.Sc. Information Technology (2022–2025)</strong><br/>
                      <small className="text-light opacity-75">Bharathiar University</small>
                    </div>
                  </li>
                  <li className="mb-3 d-flex align-items-center">
                    <i className="bi bi-building text-primary fs-4 me-3"></i>
                    <div>
                      <strong className="text-light">A.G. Arts &amp; Science College</strong><br/>
                      <small className="text-light opacity-75">Affiliated with Bharathiar University</small>
                    </div>
                  </li>
                  <li className="mb-3 d-flex align-items-center">
                    <i className="bi bi-geo-alt-fill text-primary fs-4 me-3"></i>
                    <div>
                      <strong className="text-light">Location</strong><br/>
                      <small className="text-light opacity-75">Tiruppur, Tamil Nadu, India</small>
                    </div>
                  </li>
                  <li className="mb-3 d-flex align-items-center">
                    <i className="bi bi-translate text-primary fs-4 me-3"></i>
                    <div>
                      <strong className="text-light">Languages</strong><br/>
                      <small className="text-light opacity-75">Tamil, English</small>
                    </div>
                  </li>
                  <li className="mb-3 d-flex align-items-center">
                    <i className="bi bi-check-circle-fill text-primary fs-4 me-3"></i>
                    <div>
                      <strong className="text-light">Availability</strong><br/>
                      <small className="text-light opacity-75">Immediate Joiner</small>
                    </div>
                  </li>
                </ul>

                <div className="about-rocket" style={{ pointerEvents: 'none' }}>
                  <Lottie
                    animationData={rocketAnimation}
                    loop={true}
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default About;