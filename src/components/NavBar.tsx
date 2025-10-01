import Link from 'next/link';

const NavBar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold hover:text-blue-200 transition-colors duration-300">My Website</Link>
        <ul className="flex space-x-6">
          <li><Link href="/" className="hover:text-blue-200 transition-colors duration-300">Home</Link></li>
          <li><Link href="/about" className="hover:text-blue-200 transition-colors duration-300">About</Link></li>
          <li><Link href="/contact" className="hover:text-blue-200 transition-colors duration-300">Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;