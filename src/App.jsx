import './App.css';
import Overlay from './components/Overlay';
import About from './sections/About';
import Services from './sections/Services';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Contact from './sections/Contact';

function App() {
  return (
    <div className="app-container">
      <Overlay />
      <About />
      <Services />
      <Projects />
      <Skills />
      <Contact />
    </div>
  );
}

export default App;
