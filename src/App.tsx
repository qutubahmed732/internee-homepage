import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import InternshipCards from './components/InternshipCards';
import Collaborators from './components/Collaborators.tsx';
import TaskManagemantPlatform from './components/TaskManagemant.tsx';
import InstructorPortal from './components/InstructorPortal.tsx';
import ProfessionalDevelopment from './components/ProfessionalDevelopment.tsx';
import AIMockInterviews from './components/Interviews.tsx';
import HowItWorks from './components/HowItWorks.tsx';
import AICareer from './components/AICareer.tsx';
import CommunityCTA from './components/CommunityCTA.tsx';
import Footer from './components/Footer.tsx';

function App() {

  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Collaborators />
            <InternshipCards />
            <TaskManagemantPlatform />
            <InstructorPortal />
            <ProfessionalDevelopment />
            <AIMockInterviews />
            <HowItWorks />
            <AICareer />
            <CommunityCTA />
          </>
        } />
        {/* Aapne doosre paths yahan add karne hain */}
      </Routes>
      <Footer />
    </div>
  );
}

export default App;