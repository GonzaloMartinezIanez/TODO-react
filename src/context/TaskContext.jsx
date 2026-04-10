import { createContext, useContext } from "react";
import { useTask } from "../hooks/useTasks";

export const TaskContext = createContext();

export function TaskProvider({ children }) {
    const taskHook = useTask();

    return (
        <TaskContext.Provider value={taskHook}>
            {children}
        </TaskContext.Provider>
    )
}

export function useTaskContext() {
    const context = useContext(TaskContext);
    if (!context) {
        throw new Error('useTaskContext debe ser usado dentro de un TaskProvider');
    }
    return context;
}