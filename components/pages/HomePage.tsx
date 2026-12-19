
import React from 'react';
import { Helmet } from 'react-helmet-async';
import IntroSection from '../IntroSection';
import AboutSection from '../AboutSection';
import JourneySection from '../JourneySection';
import EcosystemSection from '../EcosystemSection';
import GitHubSection from '../GitHubSection';
import ConnectSection from '../ConnectSection';
import CoffeeSection from '../CoffeeSection';
import Footer from '../Footer';
import MissionSection from '../MissionSection';
import ReachSection from '../ReachSection';
import BiographyLink from '../BiographyLink';
import JsonLd from '../JsonLd';

const HomePage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Jason Peters (JayP) | ETHIO ቴክ with JayP</title>
        <meta name="description" content="An immersive portfolio for Jason Peters (JayP), a Tech Alchemist and founder of the ETN Ecosystem on the TON Blockchain. Explore the future of Web3 and AI." />
        <link rel="canonical" href="https://jayp89.github.io/jasonpeters.ton/" />
        <meta property="og:title" content="Jason Peters (JayP) | ETHIO ቴክ with JayP" />
        <meta property="og:description" content="An immersive portfolio for Jason Peters (JayP), founder of the ETN Ecosystem on TON (Jetton). Distinct from Electroneum." />
        <meta property="og:url" content="https://jayp89.github.io/jasonpeters.ton/" />
      </Helmet>
      
      <JsonLd />

      <IntroSection />
      <ReachSection />
      <GitHubSection />
      <MissionSection />
      <AboutSection />
      <JourneySection />
      <EcosystemSection />
      <ConnectSection />
      <CoffeeSection />
      <BiographyLink />
      <Footer />
    </>
  );
};

export default HomePage;
