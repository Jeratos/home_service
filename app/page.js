import Testimonials from "./home/testimonials";
import Hero from "./home/Hero";
import Aside from "./home/aside";
import PopularService from "./home/PopularService";
import FAQ from "./services/services-component/FAQ";
export default function Home() {
  return (
    <>
  <Hero/>
  <Aside/>
  <PopularService/>
  <Testimonials/>
  <FAQ/>
    </>
  );
}
