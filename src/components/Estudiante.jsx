export const Estudiante = ({ estudiante, actualizarStatus }) => {

  const { id, name, email, image, status } = estudiante;



  const getClasesBoton = (tipo) => {
    const paletaPredefinida = "w-1/3 px-2 py-1 rounded font-semibold hover:scale-105 active:bg-gray-600 active:text-white";
    if (status === tipo) {
      return `${paletaPredefinida} !bg-blue-500 !text-black`;
    }
    return `${paletaPredefinida} !bg-gray-300 !text-black hover:bg-gray-400`;
  };

  const colorEstado = (estado) => {
  if (estado === "Presente") return "text-green-400";
  if (estado === "Ausente") return "text-red-400";
  if (estado === "Tarde") return "text-yellow-400";
  return "text-gray-600";
};


  return (
    <div className="bg-white shadow-md rounded-lg p-3">
      <div className="flex items-start">
        <img src={image} alt="foto estudiante"className="w-16 h-16 rounded-full mr-2"/>
        <div>
          <h3 className="text-lg font-semibold">{name}</h3>
          <p className="text-gray-600">ID: {id}</p>
        </div>
        <div className="ml-auto">
          <span className={`font-bold ${colorEstado(status)}`}>{status}</span>
        </div>
      </div>
      <div className="flex justify-between mt-4 gap-4">
        <button onClick={() => actualizarStatus(id, "Presente")} className={getClasesBoton("Presente")}>
          Presente
        </button>
        <button onClick={() => actualizarStatus(id, "Ausente")} className={getClasesBoton("Ausente")}>
          Ausente
        </button>
        <button
          onClick={() => actualizarStatus(id, "Tarde")}
          className={getClasesBoton("Tarde")}
        >
          Tarde
        </button>
      </div>
    </div>
  );

};