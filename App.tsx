import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { NetworkSection } from './components/NetworkSection';
import { FeaturedTools } from './components/FeaturedTools';
import { ComparisonTable } from './components/ComparisonTable';
import { Tutorials } from './components/Tutorials';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main>
        <Hero />
        <NetworkSection />
        <FeaturedTools />
        <ComparisonTable />
        <Tutorials />
      </main>
      <Footer />
    </div>
  );
};

export default App;