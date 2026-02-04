import React from 'react';
import { HashRouter as Router, Routes, Route, ScrollRestoration } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { NewsAdmissions } from './pages/NewsAdmissions';
import { ScoreLookup } from './pages/ScoreLookup';

function App() {
  return (
    <Router>
      {/* ScrollRestoration ensures page goes to top on navigation */}
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/news" element={<NewsAdmissions />} />
          <Route path="/scores" element={<ScoreLookup />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
