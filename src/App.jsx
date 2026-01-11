import React from 'react';
import Layout from './components/Layout';
import Hero from './sections/Hero';
import Tracklist from './sections/Tracklist';
import Tour from './sections/Tour';
import Merch from './sections/Merch';
import Contact from './sections/Contact';

function App() {
  return (
    <Layout>
      <Hero />
      <Tracklist />
      <Merch />
      <Tour />
      <Contact />
    </Layout>
  );
}

export default App;