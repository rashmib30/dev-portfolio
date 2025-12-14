export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between py-6">
      {/* Left: Name + Nav */}
      <div className="flex items-center gap-10">
        <div className="flex gap-6 text-sm text-gray-600">
          <a href="#projects" className="hover:text-black transition">
            Projects
          </a>
          <a href="#skills" className="hover:text-black transition">
            Skills
          </a>
          <a href="#about" className="hover:text-black transition">
            About
          </a>
          <a href="#contact" className="hover:text-black transition">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
