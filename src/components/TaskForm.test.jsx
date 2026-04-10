import { render, screen, fireEvent } from "@testing-library/react";
import TaskForm from "./TaskForm";
import { TaskContext } from "../context/TaskContext";

describe("TaskFrom", () => {
    it("Should add new task", () => {
        const addTask = vi.fn();

        render(
            <TaskContext.Provider value={{ addTask }}>
                <TaskForm/>
            </TaskContext.Provider>
        );

        const textarea = screen.getByPlaceholderText("Nombre de la nueva tarea");
        const button = screen.getByDisplayValue("Crear nueva tarea");

        fireEvent.change(textarea, { target: { value: "Nueva tarea de prueba" } });

        fireEvent.click(button);

        expect(addTask).toHaveBeenCalledWith("Nueva tarea de prueba");
    });

    it("Should add new task pressing ENTER", () => {
        const addTask = vi.fn();

        render(
            <TaskContext.Provider value={{ addTask }}>
                <TaskForm />
            </TaskContext.Provider>
        );

        const textarea = screen.getByPlaceholderText("Nombre de la nueva tarea");

        fireEvent.change(textarea, { target: { value: "Nueva tarea con Enter" } });

        fireEvent.keyDown(textarea, {
            key: "Enter",
            code: "Enter",
            charCode: 13,
        });

        expect(addTask).toHaveBeenCalledWith("Nueva tarea con Enter");
    });

    it("Shouldn't add new task if textarea is empty", () => {
        const addTask = vi.fn();

        render(
            <TaskContext.Provider value={{ addTask }}>
                <TaskForm />
            </TaskContext.Provider>
        );

        const button = screen.getByDisplayValue("Crear nueva tarea");

        fireEvent.click(button);

        expect(addTask).not.toHaveBeenCalled();
    });
});