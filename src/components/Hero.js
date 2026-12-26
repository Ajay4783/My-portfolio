import React, { useCallback, useState } from 'react';
import { Typewriter } from 'react-simple-typewriter';
import Lottie from "lottie-react"; 
import codingAnimation from "../space_boy_developer.json";
import ResumeModal from './ResumeModal';

const Hero = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const closeResumeModal = useCallback(() => setIsResumeOpen(false), []);

  return (
    <section id="home" className="container py-5 mt-5">
      <div className="row align-items-center">
        <div className="col-md-6" data-aos="fade-right">

          <h4 className="text-light">Hello, I'm</h4>

          <h1 className="display-3 fw-bold">
            <span className="text-primary">Ajay S.</span>
          </h1>

          <h3 className="mb-4 text-light">
            I am a{' '}
            <span style={{ color: '#00d2ff', fontWeight: 'bold' }}>
              <Typewriter
                words={[
                  'Mobile Application Developer (React Native)',
                  'Python Full Stack Developer',
                ]}
                loop={true}
                cursor
                cursorStyle='|'
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </span>
          </h3>

         <p className="text-light opacity-50 mt-4 lead" style={{ maxWidth: '600px' }}>
           Building scalable cross-platform mobile apps (Android & iOS) and full-stack web solutions with React Native, React.js, Python & Django.
         </p>

          <div className="mt-4 d-flex flex-column flex-sm-row gap-3">
            <a href="#projects" className="btn btn-primary btn-lg shadow">View Projects</a>
            <button
              type="button"
              onClick={() => setIsResumeOpen(true)}
              className="btn btn-outline-light btn-lg shadow"
            >
              View Resume <i className="bi bi-file-earmark-pdf ms-2"></i>
            </button>
          </div>
        </div>

        <div className="col-md-6 text-center mt-4 mt-md-0" data-aos="fade-left">
            <Lottie
                animationData={codingAnimation}
                loop={true}
                className="img-fluid"
                style={{ height: '400px', background: 'transparent' }}
            />
        </div>

      </div>

      <ResumeModal isOpen={isResumeOpen} onClose={closeResumeModal} />
    </section>
  );
};

export default Hero;