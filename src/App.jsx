import { useState, useEffect } from 'react';
import './App.css';

function App() {

  const [estados, setEstados] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {

    fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome")
      .then(response => response.json())
      .then(dados => {
        setEstados(dados);
        setCarregando(false);
      });

  }, []);

  return (
    <div className="container">
      <h1>Estados Brasileiros</h1>

      {carregando && <p>Carregando estados...</p>}

      <ul>
        {estados.map(estado => (
          <li key={estado.id}>
            {estado.nome} ({estado.sigla})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;