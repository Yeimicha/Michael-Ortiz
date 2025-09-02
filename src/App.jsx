  
import Card from "./components/Card.jsx";
import "./App.css";

function App() {
  const datos = [
    { titulo: "Título 1", contenido: "Componente Tres" },
    { titulo: "Título 2", contenido: "Componente Tres" },
    { titulo: "Título 3", contenido: "Componente Tres" },
    { titulo: "Título 4", contenido: "Componente Tres" },
  ];

  return (
    <div className="app">
      <header className="componente-uno">COMPONENTE UNO</header>

      <main className="componente-dos">
        {datos.map((item, index) => (
          <Card
            key={index}
            titulo={item.titulo}
            contenido={item.contenido}
          />
        ))}
      </main>

     
    </div>
  );
}

export default App;
