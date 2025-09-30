import React from "react";
import Navigate from './components/Navigate'
import About from './components/About'
import Footer from './components/Footer'
import Projects from './components/Projects'
import Hero from './components/Hero'


function App() {
    return (
        <>
            <Navigate />
            <Hero />
            <About />
            <Projects />
            <Footer />
        </>
    )
}

export default App