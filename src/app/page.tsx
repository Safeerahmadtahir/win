import Hero from "@/components/Hero";

const Home = () => {
  return (
    <main>
      <Hero />
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-gray-800 animate-fade-in">Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 animate-fade-in">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">Fast</h3>
              <p className="text-gray-600">Built with Next.js for optimal performance and speed.</p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 animate-fade-in">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">Modern</h3>
              <p className="text-gray-600">Uses the latest technologies and best practices in web development.</p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 animate-fade-in">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">Responsive</h3>
              <p className="text-gray-600">Looks great and works perfectly on all devices and screen sizes.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
