import { useState } from 'react'
import './App.css'

function App() {
  const [genero, setGenero] = useState("")
  const [pais, setPais] = useState("")

  const generos = [
    "Acción", "Aventura", "Animación", "Comedia", "Drama", "Terror",
    "Ciencia Ficción", "Fantasía", "Romance", "Suspenso", "Documental",
    "Crimen", "Western", "Bélica", "Musical"
  ]

  const paises = [
    "Estados Unidos", "España", "México", "Argentina", "Francia",
    "Reino Unido", "Japón", "Corea del Sur", "India", "Italia",
    "Alemania", "Canadá", "Brasil", "Australia", "China"
  ]

  return (
    <div className="fondo">
      <div className="contenedor">
        <h1>Géneros de Películas</h1>

        <div className="tarjeta">
          <label>Género de la película</label>
          <select value={genero} onChange={(e) => setGenero(e.target.value)}>
            <option value="">-- Selecciona género --</option>
            {generos.map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>

        <div className="tarjeta">
          <label>País de origen</label>
          <select value={pais} onChange={(e) => setPais(e.target.value)}>
            <option value="">-- Selecciona país --</option>
            {paises.map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        {genero && pais && (
          <div className="resultado">
            <h2>¡Perfecto!</h2>
            <p>Género: <strong>{genero}</strong></p>
            <p>País: <strong>{pais}</strong></p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App