import { render, screen } from "@testing-library/react";
import TaskList from "./TaskList";
import { TaskContext } from "../context/TaskContext";
import { FILTERSOPTIONS } from "../enums/filter";

describe("TaskList", () => {
    it("Should show no tasks", () => {
        render(
            <TaskContext.Provider value={{ tasks: [] }}>
                <TaskList />
            </TaskContext.Provider>
        );

        expect(screen.getByText("No hay ninguna tarea.")).toBeInTheDocument();
    });

    it("Should render two tasks", () => {
        const tasks = [
            { id: 1, text: "Tarea 1", completed: false },
            { id: 2, text: "Tarea 2", completed: true },
        ];

        render(
            <TaskContext.Provider value={{ tasks }}>
                <TaskList />
            </TaskContext.Provider>
        );

        expect(screen.getByText("Tarea 1")).toBeInTheDocument();
        expect(screen.getByText("Tarea 2")).toBeInTheDocument();
    });

    it("Should show only pending tasks", () => {
        const tasks = [
            { id: 1, text: "Tarea 1", completed: false },
            { id: 2, text: "Tarea 2", completed: true },
            { id: 3, text: "Tarea 3", completed: true },
            { id: 4, text: "Tarea 4", completed: false },
            { id: 5, text: "Tarea 5", completed: true },
        ];

        render(
            <TaskContext.Provider value={{ tasks, filter: FILTERSOPTIONS.PENDIENTES}}>
                <TaskList />
            </TaskContext.Provider>
        );

        // Si el texto de getByText no está en el DOM, se produce un error
        //expect(screen.getByText("Reiniciar")).not.toBeInTheDocument();
        expect(() => getByText("Reiniciar")).toThrow();
    });
});