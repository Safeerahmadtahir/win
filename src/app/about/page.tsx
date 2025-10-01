const About = () => {
  return (
    <main className="py-16 px-4 bg-gray-50 min-h-screen">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800 animate-fade-in">About Us</h1>
        <p className="text-lg text-center mb-12 text-gray-600">Learn more about our mission and values.</p>
        <div className="max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="mb-6 animate-fade-in">
            Hello! I’m Safeer Rajput Sb, a passionate web developer focused on building modern, responsive, and high-performance websites. I specialize in Next.js, TypeScript, and Tailwind CSS, combining clean code with sleek animations and professional design. My goal is to deliver engaging, user-friendly web experiences that are both visually appealing and technically robust."          </p>
          <p className="mb-6 animate-fade-in">
            Our mission is to build websites that not only look great but also provide exceptional user experiences. We believe in clean code, responsive design, and continuous improvement.
          </p>
          <p className="animate-fade-in">
            Whether you're looking for a simple landing page or a complex web application, we're here to help bring your vision to life with cutting-edge tools and best practices.
          </p>
        </div>
      </div>
    </main>
  );
};

export default About;