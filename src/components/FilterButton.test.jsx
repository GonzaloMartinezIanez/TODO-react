import { render, screen, fireEvent } from "@testing-library/react";
import FilterButton from "./FilterButton";
import { TaskContext } from "../context/TaskContext";
import { FILTERSOPTIONS } from "../enums/filter";

describe("FilterButton", () => {
    it("Should set the filter to 'pendientes' when pressing it's button", () => {
        const setFilter = vi.fn();

        render(
            <TaskContext.Provider value={{ filter: FILTERSOPTIONS.TODAS, setFilter }}>
                <FilterButton />
            </TaskContext.Provider>
        );

        const button = screen.getByText("Pendientes");

        fireEvent.click(button);

        expect(setFilter).toHaveBeenCalledWith(FILTERSOPTIONS.PENDIENTES);
    });

    it("Should set the filter to 'completas' when pressing it's button", () => {
        const setFilter = vi.fn();

        render(
            <TaskContext.Provider value={{ filter: FILTERSOPTIONS.TODAS, setFilter }}>
                <FilterButton />
            </TaskContext.Provider>
        );

        fireEvent.click(screen.getByText("Completas"));

        expect(setFilter).toHaveBeenCalledWith(FILTERSOPTIONS.COMPLETADAS);
    });

    it("Should set the filter to 'todas' when pressing it's button", () => {
        const setFilter = vi.fn();

        render(
            <TaskContext.Provider value={{ filter: FILTERSOPTIONS.PENDIENTES, setFilter }}>
                <FilterButton />
            </TaskContext.Provider>
        );

        fireEvent.click(screen.getByText("Todas"));

        expect(setFilter).toHaveBeenCalledWith(FILTERSOPTIONS.TODAS);
    });

    it("Shouldn't set the filter if its already that filter", () => {
        const setFilter = vi.fn();

        render(
            <TaskContext.Provider value={{ filter: FILTERSOPTIONS.TODAS, setFilter }}>
                <FilterButton />
            </TaskContext.Provider>
        );

        const button = screen.getByText("Todas");

        fireEvent.click(button);

        expect(setFilter).not.toHaveBeenCalled();
    });

    it("Should disable the active button", () => {
        render(
            <TaskContext.Provider value={{ filter: FILTERSOPTIONS.TODAS, setFilter: vi.fn() }}>
                <FilterButton />
            </TaskContext.Provider>
        );

        const button = screen.getByText("Todas");

        expect(button).toBeDisabled();
    });
});