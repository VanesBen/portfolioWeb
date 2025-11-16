const navLinks = [
  { href: '#about-me', label: 'About Me' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#experience', label: 'Experience' },
  { href: '#certification', label: 'Certification & Award' },
];

function Navbar () {
    return (
      <header className="absolute z-50 left-1/2 top-0 transform -translate-x-1/2 container mx-auto max-w-6xl flex items-center justify-between py-4 px-5 lg:px-8 xl:px-10">
        {/* Logo */}
        <a className="block text-white font-bold text-xl" href="#hero">
          <h3>
          BENEDICTUS <br/>
          J/V
          </h3>
        </a>

        {/* Nav */}
        <nav className="hidden lg:flex items-center space-x-8">
          <ul className="flex space-x-6">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="text-white hover:text-indigo-200 transition-colors">
                {link.label}
              </a>
            </li>
          ))}
          </ul>
        </nav>
        <div className="Humberger Menu lg:hidden bg-slate-300">
          <button className="fhumberger">

          </button>
        </div>
      </header>
    );
}

export default Navbar;