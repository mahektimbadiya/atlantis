import './App.css';
import FooterSection from './componentes/footer';
import Header from './componentes/header';
import HomePage from './routes/homePage';
import "./scss/main.scss"

function App() {
  return (
    <div>
      <Header/>
      <HomePage/>
      <FooterSection/>
    </div>
  );
}

export default App;
