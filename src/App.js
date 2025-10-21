import './App.css';
import Navbar from './components/navbar';
import Footer from './components/footer';
import About from './pages/about';
import Projects from './pages/projects';
import Home from './pages/home';
import Achievements from './pages/achievements';
import Contact from './pages/contact';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Skills from './pages/skills';
import '@fortawesome/fontawesome-free/css/all.min.css';



function App() {
  return (
    <Router>
      
      <div className='app'>
        
      <Navbar />

      <main className='main'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} /> 
          <Route path="/projects" element={<Projects />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
      </div>
    </Router>
  );
}

export default App;

