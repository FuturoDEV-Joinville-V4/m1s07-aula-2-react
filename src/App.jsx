import { Header } from "./components/Header"
import { HeroSection } from './components/HeroSection'
import { ArticlesPremium } from "./components/ArticlesPremium"

import './App.css'

const isPremium = false;

function App() {
  return (
    <>
      <Header />
      <HeroSection 
        title="Seja bem-vindo!" 
        subtitle="Lorem ipsum dolor sit." 
        description="Lorem ipsum dolor sit amet consectetur, adipisicing elit. Illum et recusandae voluptas sint, inventore tempora." 
      />
      
      <div className="container_about_me">
        <h3>Sobre mim</h3>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Rem similique autem dolore quae? Cupiditate, magni, ex ratione odio dolore sit fuga nulla officiis quisquam eveniet explicabo ut porro, necessitatibus similique.
        Ut alias a ipsam quibusdam, dignissimos temporibus soluta quo consequuntur ea eum sed omnis, iste illum aperiam magni dolore consectetur! Doloremque eum, voluptate cumque a sed quam quas fugiat tempore.
        Reiciendis blanditiis tempora deleniti at, rem omnis doloribus dolor ipsum corporis error facilis ea, consequuntur dolore ipsa alias sed consectetur inventore soluta aspernatur eligendi suscipit quis ut consequatur cumque. Incidunt?</p>
      </div>

      <div className="container_about_me">
        <ArticlesPremium isPremium />
      </div>


      <button disabled>Habilitado</button>
    </>
  )
}

export default App
