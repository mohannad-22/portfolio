import React from 'react';
import Header from './components/Header';
import Robot from './components/Robot';
import Footer from './components/Footer';
import CTA from './components/CTA';
import InstantConversion from './components/Products/InstantConversion';
import ReputationManagement from './components/Products/ReputationManagement';
import DatabaseReactivation from './components/Products/DatabaseReactivation';
import AIChatbots from './components/Products/AIChatbots';
import LinkedGenius from './components/Products/LinkedGenius';
import CustomAgents from './components/Products/CustomAgents';
import './index.css';

const App: React.FC = () => {
  return (
    <div className="app">
      <Header />
      <Robot />
      <main>
        <section id="products">
          <InstantConversion />
          <ReputationManagement />
          <DatabaseReactivation />
          <AIChatbots />
          <LinkedGenius />
          <CustomAgents />
        </section>
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;