import { useTaskContext } from "../context/TaskContext"
import { FILTERSOPTIONS } from "../enums/filter";

// Componente que cambia el filtro mediante el contexto
export default function FilterButton(){
    const { filter, setFilter } = useTaskContext();
    return (
        <div className="filters">
            <button disabled={filter === FILTERSOPTIONS.TODAS} onClick={() => setFilter(FILTERSOPTIONS.TODAS)}>Todas</button>
            <button disabled={filter === FILTERSOPTIONS.PENDIENTES} onClick={() => setFilter(FILTERSOPTIONS.PENDIENTES)}>Pendientes</button>
            <button disabled={filter === FILTERSOPTIONS.COMPLETADAS} onClick={() => setFilter(FILTERSOPTIONS.COMPLETADAS)}>Completas</button>
        </div>
    )
}