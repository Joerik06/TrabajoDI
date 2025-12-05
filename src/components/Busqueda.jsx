import { MdSearch } from "react-icons/md";

export function Busqueda() {
    return (
    <section className="px-4 flex justify-end">
      <div className="bg-white p-3 rounded-xl shadow flex items-center gap-2">
        <MdSearch>search</MdSearch>
        <input
          placeholder="Buscar Estudiante"
        />
      </div>
    </section>
  );
}