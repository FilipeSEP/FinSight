import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Nav } from './components/Nav';
import { UiProvider } from './hooks/ui';
import About from './pages/About';
import Architecture from './pages/Architecture';
import CaseStudies from './pages/CaseStudies';
import Documents from './pages/Documents';
import Financial from './pages/Financial';
import Home from './pages/Home';
import Lab from './pages/Lab';
import { NotFound } from './pages/Planned';
import Workspace from './pages/Workspace';

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <UiProvider>
      <div className="demo">Ambiente demonstrativo · Séries fictícias, documentos de exemplo e respostas simuladas.</div>
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pesquisa" element={<Workspace />} />
          <Route path="/comparador" element={<Financial key="compare" compare />} />
          <Route path="/laboratorio" element={<Lab />} />
          <Route path="/documentos" element={<Documents />} />
          <Route path="/explorador" element={<Financial key="explore" />} />
          <Route path="/estudos-de-caso" element={<CaseStudies />} />
          <Route path="/arquitetura" element={<Architecture />} />
          <Route path="/sobre" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </UiProvider>
  );
}
