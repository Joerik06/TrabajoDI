import { useState } from "react"
import { Busqueda } from "./components/Busqueda"
import { Estadisticas } from "./components/Estadisticas"
import { Header } from "./components/Header"
import { estudiantesIniciales} from "./data/students"
import { Estudiante } from "./components/Estudiante"

export const App=() => {

const [estudiante, setEstudiante] = useState(
  estudiantesIniciales.map(e => ({
    ...e,
    status: "Presente" 
  }))
);



  const total= estudiante.length;
  const presentes = estudiante.filter(s => s.status === "Presente").length;
  const ausentes  = estudiante.filter(s => s.status === "Ausente").length;
  const tardes    = estudiante.filter(s => s.status === "Tarde").length;

const actualizarStatus = (id, nuevoStatus) => {
    setEstudiante(estudianteAntiguo =>
      estudianteAntiguo.map(e =>
        e.id === id ? { ...e, status: nuevoStatus } : e
      )
    );
  };

  return (
    
    <div className="w-full min-h-screen bg-gray-100 text-black">
      <Header />
      <main className="p-6 w-full">
        <Estadisticas 
        total={total}
        presentes={presentes}
          ausentes={ausentes}
          tardes={tardes}
          />
          
        <Busqueda />


      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
        {estudiante.map((s) => (
          <Estudiante key={s.id} estudiante={s} actualizarStatus={actualizarStatus}/>
        ))}
      </div>
      </main>
    </div>
  );
};