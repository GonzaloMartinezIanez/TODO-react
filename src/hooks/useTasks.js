import { useEffect, useState } from "react";
import { FILTERSOPTIONS } from "../enums/filter";

const localStorageKey = "tasks";

// Custom hook que se encarga de leer y escribir las taréas en el localStorage
export function useTask() {
  // Obtener la información de locaStorage si hay
  const [tasks, setTasks] = useState(() => {
    try {
      const items = localStorage.getItem(localStorageKey);
      return items ? JSON.parse(items) : [];
    } catch(err) {
      console.log(err);
      return [];
    };
  });

  // Estado para guardar el filtrado
  const [filter, setFilter] = useState(FILTERSOPTIONS.TODAS);

  // Cada vez que se modifica el state "task" se guarda en localStorage
  useEffect(() => {
    localStorage.setItem(localStorageKey, JSON.stringify(tasks));
  }, [tasks]);

  // Función que añade una nueva tarea
  // texto debe ser un string
  const addTask = (texto) => {
    const newTask = {
        id: Date.now(),
        text: texto,
        completed: false
    }
    setTasks([...tasks, newTask])
  }

  const removeTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  // Cambia el estado de una tarea mediante su id
  const changeTaskStatus = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  }

  return {tasks, filter, setFilter, addTask, removeTask, changeTaskStatus,};
}