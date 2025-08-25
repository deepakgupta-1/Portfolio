import React from 'react'
import './App.css'

import Header from './components/Header'
import AboutMe from './components/AboutMe'
import Projects from './components/Projects/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
import Hobbies from './components/Hobbies'
import ExtraCirricular from './components/ExtraCirricular'
import Contact from './components/Contact'
import Download from './components/Download'

const App = () => {
  return (
    <>
    <div className='bg-slate-100 px-3 py-8'>
      <div className='bg-white max-w-4xl mx-auto rounded-xl shadow-lg'>
      <Header />
      <AboutMe />
      <Projects />
      <Skills />
      <Education />
      <Hobbies />
      {/* <ExtraCirricular /> */}
      <Contact />
      <div className='flex justify-center p-8 border-t border-gray-200 mt-8'>
          <Download />
        </div>

      </div>
    </div>
    </>
  )
}

export default App
