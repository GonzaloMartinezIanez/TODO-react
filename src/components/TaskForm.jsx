import { useTaskContext } from "../context/TaskContext"
import { useState } from "react";

// Componente que añade una nueva tarea a la lista
export default function TaskForm(){
    const [texto, setTexto] = useState("");
    const { addTask } = useTaskContext();

    const handleSubmit = (event) => {
        event.preventDefault();
        if(texto != "")
            addTask(texto);
        setTexto("");
    }

    // Vincular el contenido del input al estado
    const handleChange = (event) => {
        setTexto(event.target.value);
    }

    // Permitir crear nuevas tareas pulsando enter
    const handleEnter = (event) => {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            handleSubmit(event);
        }
    }

    return (
        <form onSubmit={handleSubmit} >  
            <textarea 
                onChange={handleChange}
                onKeyDown={handleEnter}
                value={texto}
                type="text"
                name="crear-task"
                placeholder="Nombre de la nueva tarea"/>
            <input type="submit" value="Crear nueva tarea"/>
        </form>
    )
}