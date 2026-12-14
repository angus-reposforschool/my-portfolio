import { Link } from 'react-router-dom'

function Header() {
  return (
    <header>
      <nav className="flex gap-6">
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/work">Work</Link>
        <Link to="/resume">Resume</Link>
      </nav>
    </header>
  )
}

export default Header;
