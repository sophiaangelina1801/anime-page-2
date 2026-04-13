import { useState } from 'react'
import './App.css'
import logo from './assets/capa gyro.jpg'
import seta from './assets/seta1.png'

export default function App() {
  const [count, setCount] = useState(0)

  return  (
    <main> 
      <header>

      <img className='seta' src={seta} alt="" />
      <img className='gyro'src={logo} alt="" />
      <h1>Jojo's Bizarre Adventure: Steel Ball Run</h1>
      <h2>Gênero: Seinen, Aventura, Faroeste..</h2>
      <p>95 Capítulos</p>
      <h3>5.0 ⭐</h3>
      <h4>Steel Ball Run (SBR) é a sétima e aclamada parte do mangá JoJo's Bizarre Adventure, escrita por Hirohiko Araki...</h4>
      <button>Ler agora</button> 
      </header>
      <section>
      </section>
    </main>
  )
}

