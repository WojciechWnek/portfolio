import Hero from "./Hero";

const Home = () => {
  return (
    <section id="home" className="relative flex min-h-svh flex-col">
      <p className="2xs:left-8 absolute top-6 left-5 text-lg font-semibold md:hidden">
        Wojciech Wnek
      </p>
      <Hero />
    </section>
  );
};

export default Home;
