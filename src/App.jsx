import { useState } from "react";
import Alerta from "./components/ui/Alerta";
import Boton from "./components/ui/Boton";

function App() {
  const [mostrarAlerta, setMostrarAlerta] = useState(false);

  const lanzarAlerta = () => {
    setMostrarAlerta(true);
    setTimeout(() => {
      setMostrarAlerta(false);
    }, 3000);
  };

  return (
    <div className="App">
        <h1>Hola Mundo desde React</h1>
        <Boton onClick={() => { alert("Botón primary clicado"); }} variant="primary" size="xs">Primary</Boton>
        <Boton onClick={() => { alert("Botón secondary clicado"); }} variant="secondary" size="s">Secondary</Boton>
        <Boton onClick={() => { alert("Botón success clicado"); }} variant="success" size="m">Success</Boton>
        <Boton onClick={() => { alert("Botón error clicado"); }} variant="error" size="l">Error</Boton>
        <Boton onClick={() => { alert("Botón warning clicado"); }} variant="warning" size="xl">Warning</Boton>
        <Boton onClick={lanzarAlerta} variant="success" size="xl">Mostrar Alerta</Boton>
        {mostrarAlerta && <Alerta>¡Accion completada! </Alerta>}
      </div>
    )
  }
  
  export default App