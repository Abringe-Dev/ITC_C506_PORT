import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AcademicJourneyPage } from './pages/AcademicJourneyPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ItcC506Page } from './pages/ItcC506Page';
import { SkillsPage } from './pages/SkillsPage';
import { ContactPage } from './pages/ContactPage';
import { TermActivitiesPage } from './pages/TermActivitiesPage';

export default function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/academic-journey" element={<AcademicJourneyPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/itc-c506" element={<ItcC506Page />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/prelim-term" element={<TermActivitiesPage termKey="prelim" />} />
          <Route path="/midterm" element={<TermActivitiesPage termKey="midterm" />} />
          <Route path="/final-term" element={<TermActivitiesPage termKey="final" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}
