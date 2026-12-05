import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Aboutme from '../components/Aboutme'
import Skills from '../components/Skills'
import Project from '../components/Project'
import Footer from '../components/Footer'

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Aboutme />
        <Skills />
        <Project />
      </main>
      <Footer />
    </>
  )
}

export default HomePage
