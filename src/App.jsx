import './App.css'
import chicken from './assets/fchicken.jpg'

function App() {

  const yourName = "Angus";

  const currentYear = 2026;

  const favouriteColor = "purple";

  return (
    <div>

      <Link to="/Home">Home</Link>
      

      <h1>Hello, React!</h1>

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
    </div>

  );

}


export default App;
