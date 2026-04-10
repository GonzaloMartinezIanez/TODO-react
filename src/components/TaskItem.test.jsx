import { render, screen, fireEvent } from "@testing-library/react";
import TaskItem from "./TaskItem";
import { TaskContext } from "../context/TaskContext";

describe("TaskItem", () => {
    it("Should appear the name of the task", () => {
        const task = { id: 1, text: "Tarea de prueba", completed: false };

        render(
            <TaskContext.Provider value={{ }}>
                <TaskItem tarea={task} />
            </TaskContext.Provider>
        );

        expect(screen.getByText("Tarea de prueba")).toBeInTheDocument();
    });


    it("Should change status of a task", () => {
        const changeTaskStatus = vi.fn();

        const task = { id: 1, text: "Test", completed: false };

        render(
            <TaskContext.Provider value={{ changeTaskStatus }}>
                <TaskItem tarea={task} />
            </TaskContext.Provider>
        );

        fireEvent.click(screen.getByText("Completar"));

        expect(changeTaskStatus).toHaveBeenCalledWith(1);
    });

    it("Should remove a task", () => {
        const removeTask = vi.fn();

        const task = { id: 1, text: "Test", completed: false };

        render(
            <TaskContext.Provider value={{ removeTask }}>
                <TaskItem tarea={task} />
            </TaskContext.Provider>
        );

        fireEvent.click(screen.getByTestId("delete-icon"));

        expect(removeTask).toHaveBeenCalledWith(1);
    });
});