import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Education from './components/Education.jsx';
import Services from './components/Services.jsx';
import ProjectEstimator from './components/ProjectEstimator.jsx';
import Projects from './components/Projects.jsx';
import TechStack from './components/TechStack.jsx';
import Experience from './components/Experience.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  const [scopeInquiry, setScopeInquiry] = useState('');

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <TechStack />
        <Experience />
        <Projects />
        <Services />
        <ProjectEstimator onSendScope={setScopeInquiry} />
        <Contact
          scopeInquiry={scopeInquiry}
          onClearScope={() => setScopeInquiry('')}
        />
      </main>
    </>
  );
}
