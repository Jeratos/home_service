import AboutHero from './about-component/about-hero';
import Mission from './about-component/Mission';
import WeOffer from './about-component/We-Offer';
import Team from './about-component/Team';
import CTA from './about-component/CTA';
import Work from '../services/services-component/work';
import Testimonials from '../home/testimonials';

export default function About() {
  return (
    <>
<main>
     <AboutHero/>
     <Mission/>
     <WeOffer/>
     <Team/>
     <Work/> 
     <Testimonials/> 
     <CTA/>
</main>
    </>
  );
}