import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
    return (
        <MotionConfig reducedMotion="user">
            <a className="skip" href="#projects">Skip to projects</a>
            <Navbar />
            <main>
                <Hero />
                <Projects />
                <About />
                <Skills />
                <div className="wrap history">
                    <Experience />
                    <Education />
                </div>
                <Contact />
            </main>
            <Footer />
        </MotionConfig>
    )
}
