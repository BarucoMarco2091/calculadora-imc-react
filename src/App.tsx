import { useState } from 'react'
import logo from './assets/logo.png'
import './App.css'

function App() {

  interface InfoProps {
    title: string;
    weight: number | string;
    height: number | string;
  }

  const [height, setHeight] = useState(0)
  const [weight, setWeight] = useState(0)
  const [info, setInfo] = useState<InfoProps>()

  function calcular(event: React.FormEvent) {
    event.preventDefault()
    let IMC = weight / (height * height)
    if (IMC < 18.5) {
      setInfo({
        title: "Peso baixo",
        weight: weight,
        height: height,

      })
    } else if (IMC >= 18.5 && IMC < 24.99) {
      setInfo({
        title: "Normal",
        weight: weight,
        height: height
      })
    } else if (IMC >= 25 && IMC < 29.99) {
      setInfo({
        title: "Sobrepeso",
        weight: weight,
        height: height
      })
    } else if (IMC >= 30) {
      setInfo({
        title: "Obesidade",
        weight: weight,
        height: height
      })
    }
  }

  return (
    <div className='container'>
      <img src={logo} alt="logotipo" />
      <h1 className='title'>Calculadora de IMC</h1>
      <form className='form' onSubmit={calcular}>
        <label>Altura (m)</label>
        <input
          type="number"
          className='input'
          step="0.1"
          required
          value={height}
          onChange={(e) => setHeight(Number(e.target.value))}
        />
        <label>Peso (kg)</label>
        <input
          type="number"
          className='input'
          step="0.1"
          required
          value={weight}
          onChange={(e) => setWeight(Number(e.target.value))}
        />
        <input type="submit" value="Calcular" className='button' />
      </form>

      {info && Object.keys(info).length > 0 && (
        <section className="result">
          <h2 className='result-title'>{info.title}</h2>
          <span>Altura: {info.height} m</span>
          <span>Peso: {info.weight} kg</span>
        </section>
      )}
    </div>
  )
}
export default App

