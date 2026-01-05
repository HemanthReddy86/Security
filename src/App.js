import logo from './logo.svg';
import './App.css';
import Navbar from './Components/Navbar';
import Carousel from './Components/Carousel';
import Choose from './Components/Choose';
import Services from './Components/Services';
import Clients from './Components/Clients';
import Industries from './Components/Industries';
import Contact from './Components/Contact';
import Area from './Components/Area';
import Faq from './Components/Faq';
import Brand from './Components/Brand';
import Footer from './Components/Footer';

function App() {
  return (
    <div>
    <Navbar />
    <Carousel />
    <Choose />
    <Services />
    <Clients />
    <Industries />
    <Contact />
    <Area />
    <Faq />
    <Brand />
    <Footer />
    </div>
  );
}

export default App;
