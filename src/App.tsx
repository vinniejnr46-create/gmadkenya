/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { EventsPage } from './pages/EventsPage';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { PageId, ProjectCategory } from './types';

function parseHashPage(): PageId {
  const raw = window.location.hash.replace('#', '').toLowerCase();
  if (raw === 'about' || raw === 'projects' || raw === 'events' || raw === 'contact') {
    return raw;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(parseHashPage);
  const [projectCategory, setProjectCategory] = useState<ProjectCategory>('All');
  const [selectedProjectId, setSelectedProjectId] = useState<string | undefined>(undefined);
  const [contactPreselectedProject, setContactPreselectedProject] = useState<string>('');

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseHashPage());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (
    page: PageId,
    options?: { projectCategory?: ProjectCategory; projectId?: string }
  ) => {
    if (options?.projectCategory) {
      setProjectCategory(options.projectCategory);
    } else if (page === 'projects' && !options?.projectId) {
      setProjectCategory('All');
    }

    setSelectedProjectId(options?.projectId);
    if (page !== 'contact') {
      setContactPreselectedProject('');
    }

    setCurrentPage(page);
    window.history.replaceState(null, '', `#${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVolunteerForProject = (projectTitle: string) => {
    setContactPreselectedProject(projectTitle);
    setCurrentPage('contact');
    window.history.replaceState(null, '', '#contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fafaf8] text-[#07130d]">
      <Navbar currentPage={currentPage} onNavigate={(page) => handleNavigate(page)} />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={(page) => handleNavigate(page)} />}
        {currentPage === 'projects' && (
          <ProjectsPage
            initialCategory={projectCategory}
            initialProjectId={selectedProjectId}
            onVolunteerForProject={handleVolunteerForProject}
          />
        )}
        {currentPage === 'events' && <EventsPage />}
        {currentPage === 'contact' && (
          <ContactPage preselectedProject={contactPreselectedProject} />
        )}
      </main>

      <Footer onNavigate={(page) => handleNavigate(page)} />
    </div>
  );
}
