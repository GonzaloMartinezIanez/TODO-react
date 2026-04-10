import TaskItem from "./TaskItem"
import { useTaskContext } from "../context/TaskContext"
import { FILTERSOPTIONS } from "../enums/filter";

// Componente que muestra todas las tareas en función del
// filtro global que se use
export default function TaskList() {
    const { filter, tasks } = useTaskContext();

    if(tasks.length == 0){
        return <p style={{marginTop: "8rem"}}>No hay ninguna tarea.</p>
    }

    return (
        <ul>
            {tasks.map(tarea => {
                switch(filter){
                    case(FILTERSOPTIONS.PENDIENTES):
                        if(!tarea.completed)
                            return <TaskItem key={tarea.id} tarea = {tarea}/>
                        break;
                    case(FILTERSOPTIONS.COMPLETADAS):
                        if(tarea.completed)
                            return <TaskItem key={tarea.id} tarea = {tarea}/>
                        break;
                    // Todas
                    default:
                        return <TaskItem key={tarea.id} tarea = {tarea}/>
                }          
            })}
        </ul>
    )
}