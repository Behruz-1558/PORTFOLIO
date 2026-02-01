import React from 'react'
import Hero from '../../components/Hero/Hero.jsx'
import Projects from '../../components/Projects/Projects.jsx'
import Skills from '../../components/Skills/Skills.jsx'
import About from '../../components/About/About.jsx'
import Contacts from '../../components/Contacts/Contacts.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import './Home.css'
function Home() {

  return (
    <>
      <Hero />
      <Projects />
      <Skills />
      <About />
      <Contacts />
    </>
  )
}

export default Home