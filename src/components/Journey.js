import React from 'react';
import Lottie from "lottie-react"; 
import journeyAnimation from "../List.json"; 

const Journey = () => {
  return (
    <section id="journey" className="container py-5">
      
      <h2 className="text-center fw-bold mb-5 text-light" data-aos="fade-down">My Journey</h2>
      
      <div className="row">
        
        <div className="col-md-7">
          
          <div style={{ borderLeft: '3px solid #00d2ff', position: 'relative', marginLeft: '10px' }}>

            <div className="mb-5 ms-4 position-relative" data-aos="fade-up">
              <div className="bg-primary rounded-circle position-absolute top-0 start-0 translate-middle" 
                   style={{ width: '20px', height: '20px', left: '-22px', border: '4px solid #0f2027' }}></div>
              
              <div className="card shadow-sm border-0 p-4">
                <span className="badge bg-primary mb-2 w-auto">Aug 2026 – Present</span>
                <h4 className="fw-bold text-light">Mobile Application Developer (Full-Time)</h4>
                <h5 className="text-info">itboomi innovations, Tiruppur</h5>
                <p className="mt-2 text-light opacity-75">
                  Built and shipped <strong>5+ live cross-platform React Native CLI apps</strong> (Android &amp; iOS). 
                  Integrated REST APIs, Socket.IO, and Firebase (FCM &amp; Crashlytics), and managed Google Play Store 
                  and Apple App Store / TestFlight releases.
                </p>
              </div>
            </div>

            <div className="mb-5 ms-4 position-relative" data-aos="fade-up">
              <div className="bg-success rounded-circle position-absolute top-0 start-0 translate-middle" 
                   style={{ width: '20px', height: '20px', left: '-22px', border: '4px solid #0f2027' }}></div>
              
              <div className="card shadow-sm border-0 p-4">
                <span className="badge bg-success mb-2 w-auto">May 2026 – Aug 2026</span>
                <h4 className="fw-bold text-light">Software Developer Intern</h4>
                <h5 className="text-info">itboomi innovations, Tiruppur</h5>
                <p className="mt-2 text-light opacity-75">
                  Developed responsive <strong>React Native UI screens</strong>, integrated REST APIs, debugged 
                  production issues, and collaborated in agile team sprints.
                </p>
              </div>
            </div>

            <div className="mb-5 ms-4 position-relative" data-aos="fade-up">
              <div className="bg-warning rounded-circle position-absolute top-0 start-0 translate-middle" 
                   style={{ width: '20px', height: '20px', left: '-22px', border: '4px solid #0f2027' }}></div>
              
              <div className="card shadow-sm border-0 p-4">
                <span className="badge bg-warning text-dark mb-2 w-auto">2025</span>
                <h4 className="fw-bold text-light">Python Full Stack Development</h4>
                <h5 className="text-info">FITA Academy (Certification)</h5>
                <p className="mt-2 text-light opacity-75">
                  Built full-stack web applications using <strong>Python, Django, FastAPI, React.js, and SQL databases</strong>. 
                  Also earned Oracle Cloud Infrastructure (OCI) Foundations Associate and UiPath RPA Fundamentals 
                  (Naan Mudhalvan) certifications.
                </p>
              </div>
            </div>

            <div className="mb-5 ms-4 position-relative" data-aos="fade-up">
              <div className="bg-danger rounded-circle position-absolute top-0 start-0 translate-middle" 
                   style={{ width: '20px', height: '20px', left: '-22px', border: '4px solid #0f2027' }}></div>
              
              <div className="card shadow-sm border-0 p-4">
                <span className="badge bg-danger mb-2 w-auto">2022 – 2025</span>
                <h4 className="fw-bold text-light">B.Sc. Information Technology</h4>
                <h5 className="text-info">A.G. Arts &amp; Science College (Affiliated with Bharathiar University)</h5>
                <p className="mt-2 text-light opacity-75">
                  Graduated with <strong>74.6%</strong>. Built a strong foundation in core computer science, 
                  programming (Python, C++, Java), DBMS, and software engineering principles.
                </p>
              </div>
            </div>

          </div>
        </div>

        <div className="col-md-5 d-none d-md-block"> 
          <div style={{ position: 'sticky', top: '150px' }}>
             <Lottie 
                animationData={journeyAnimation} 
                loop={true} 
                style={{ width: '100%', maxWidth: '400px' }} 
             />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Journey;