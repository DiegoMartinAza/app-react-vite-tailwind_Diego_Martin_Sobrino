import MiBoton from "./components/ui/MiBoton";

function App() {
  return (
      <div className="App">
        <h1>Hola Mundo desde React</h1>
        <MiBoton variant="primary" size="xs">Primary</MiBoton>
        <MiBoton variant="secondary" size="s">Secondary</MiBoton>
        <MiBoton variant="success" size="m">Success</MiBoton>
        <MiBoton variant="error" size="l">Error</MiBoton>
        <MiBoton variant="warning" size="xl">Warning</MiBoton>
      </div>
  )
}

export default App