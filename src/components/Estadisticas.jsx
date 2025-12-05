export const Estadisticas = ({ total, presentes, ausentes, tardes}) => {
  return (
    <div className="w-full p-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">

        <div className="bg-white rounded-lg p-3">
          <h2 className="text-xl font-semibold">Número de Estudiantes</h2>
          <p className="text-2xl font-bold">{total}</p>
        </div>

        <div className="bg-white rounded-lg p-3">
          <h2 className="text-xl font-semibold">Presentes</h2>
          <p className="text-2xl font-bold text-green-500">{presentes}</p>
        </div>

        <div className="bg-white rounded-lg p-3">
          <h2 className="text-xl font-semibold">Ausentes</h2>
          <p className="text-2xl font-bold text-red-700">{ausentes}</p>
        </div>

        <div className="bg-white rounded-lg p-3">
          <h2 className="text-xl font-semibold">Tarde</h2>
          <p className="text-2xl font-bold text-yellow-500">{tardes}</p>
        </div>

      </div>
    </div>
  );
};
