import './App.css'
import { HashRouter, Routes, Route } from 'react-router-dom'
import chicken from './assets/fchicken.jpg'
import Card from './components/Card.jsx'
import About from './components/AboutMeCard.jsx'
import Interest from './components/InterestCard.jsx'
import Blurb from './components/Blurb.jsx'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import AboutP from './pages/About'
import Work from './pages/Work'
import Resume from './pages/Resume'


function App() {

  const yourName = "Angus";

  const currentYear = 2026;

  const favouriteColor = "purple";

  return (
    <div>

      <HashRouter>
        <Header />
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<AboutP />} />
          <Route path="/work" element={<Work />} />
          <Route path="/resume" element={<Resume />} />
        </Routes>
      </HashRouter>

      

      <h1>Hello, React</h1>

      <h2>My name is {yourName} and my favourite color is {favouriteColor}</h2>

      <p>I’m learning React in {currentYear}.</p>

      <p>This is my first React component!</p>

      <p>I am excited to build</p>
      <ul>
        <li>Apps</li>
        <li>Websites</li>
        <li>Projects</li>
      </ul>

      <img src={chicken} alt="fried chicken" />

      <Card />
      <Card />
      <About />
      <Interest />
      <Blurb />
    </div>  

  );

}


export default App;
