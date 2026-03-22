import './App.css'
import Navbar       from './components/Navbar'
import Home         from './components/Home'
import About        from './components/About'
import Education    from './components/Education'
import Foundation    from './components/Foundation'
import Certificates from './components/Certificates'
import Skills       from './components/Skills'
import Projects     from './components/Projects'
import Contact      from './components/Contact'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <section id="home">         <Home />         </section>
        <section id="about">        <About />        </section>
        <section id="education">    <Education />    </section>
        <section id="foundation">   <Foundation />   </section>
        <section id="certificates"> <Certificates /> </section>
        <section id="skills">       <Skills />       </section>
        <section id="projects">     <Projects />     </section>
        <section id="contact">      <Contact />      </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <span className="footer-name">Rottela Vishnuvardhan</span>
          <span className="footer-copy">© {new Date().getFullYear()} — All rights reserved</span>
        </div>
      </footer>
    </div>
  )
}

export default App
