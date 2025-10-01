import Image from 'next/image';

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-20 px-4">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">Welcome to My Website</h1>
        <p className="text-lg md:text-xl mb-8 opacity-90">A modern and simple site built with Next.js, TypeScript, and Tailwind CSS</p>
        <div className="relative">
          <Image
            src="/my.jpg"
            alt="Hero Image"
            width={400}
            height={300}
            className="mx-auto rounded-lg shadow-2xl transition-transform duration-500 hover:scale-110 hover:rotate-1"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;