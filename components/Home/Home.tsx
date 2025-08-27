'use client'
import Features from "./Features";
import Hero from "./Hero"
import Structure from "./Structure";
import Text from "./Text";

const Home = () => {
  
  return (
    <div className="overflow-hidden">
      <Hero />
      <Features />
      <Structure />
      <Text />
    </div>
  );
};
export default Home