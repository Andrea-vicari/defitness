import React from 'react';
import { Routes, Route} from 'react-router-dom';

import NavbarFixedTop from './Components/Common/NavbarFixedTop';
import Footer from './Components/Common/Footer';
import ScrollToTop from './Components/ScrollToTop';
import Homepage from './pages/Homepage';
import AboutUsPage from './pages/AboutUsPage';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPage';
import ProjectsPage from './pages/ProjectsPage';
import PrivacyPage from './pages/PrivacyPage';
import FaqPage from './pages/FaqPage';
import SinglePost from './pages/SinglePost';
import SingleProject from './pages/SingleProject';
import Error404 from './pages/Error404';
import ScegliIntroPage from './pages/ScegliIntroPage';
import ScegliCategoriaPage from './pages/ScegliCategoriaPage';
import ElencoCategoriePage from './pages/ElencoCategoriePage';
import SingolaCategoriaPage from './pages/SingolaCategoriaPage';

function App() {

  return (
    <React.Fragment>
      <NavbarFixedTop />
      <ScrollToTop>
        <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/scegli-categoria-page" element={<ScegliCategoriaPage />} />           
            <Route path="/scegli-intro-page" element={<ScegliIntroPage />} />
            <Route path="/elenco-categorie-page" element={<ElencoCategoriePage />} />
            <Route path="/singola-categoria/:id" element={<SingolaCategoriaPage />} />


        </Routes>
        </ScrollToTop>
      <Footer />
    </React.Fragment>

  )
}

export default App