import { renderHook, act } from "@testing-library/react";
import { useTask } from "./useTasks";

describe("useTasks", () => {
    beforeEach(() => {
        localStorage.clear();
    });

    it("Should add one task", () => {
        const { result } = renderHook(() => useTask());

        act(() => {
            result.current.addTask("Nueva tarea");
        });

        expect(result.current.tasks.length).toBe(1);
    });

    it("Should remove one task", () => {
        const { result } = renderHook(() => useTask());

        act(() => {
            result.current.addTask("Tarea 1");    
        });

        const idToRemove = result.current.tasks[0].id;

        act(() => {
            result.current.removeTask(idToRemove);
        });

        expect(result.current.tasks.length).toBe(0);
    });

    it("Should change the status of one task", () => {
        const { result } = renderHook(() => useTask());

        act(() => {
            result.current.addTask("Tarea 1");    
        });

        const idToChange = result.current.tasks[0].id;

        act(() => {
            result.current.changeTaskStatus(idToChange);
        });

        expect(result.current.tasks[0].completed).toBe(true);
    });
})