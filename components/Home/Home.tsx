'use client'
import Features from "./Features";
import Hero from "./Hero"
import Structure from "./Structure";
import 'aos/dist/aos.css';

const Home = () => {
  
  return (
    <div className="overflow-hidden">
      <Hero />
      <Features />
      <Structure />
    </div>
  );
};
export default Home