import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../app/store";
import App from "../App";

const renderWithRedux = () =>
  render(
    <Provider store={store}>
      <App />
    </Provider>
  );

describe("Task Management Dashboard", () => {
  test("renders dashboard title", () => {
    renderWithRedux();
    expect(
      screen.getByRole("heading", {
        name: "Task Dashboard",
      })
    ).toBeInTheDocument();
  });

  test("renders task input field", () => {
    renderWithRedux();
    expect(
      screen.getByLabelText(/add a new task/i)
    ).toBeInTheDocument();
  });

  test("adds a new task", () => {
    renderWithRedux();

    const input = screen.getByLabelText(
      /add a new task/i
    );
    const addButton = screen.getByRole("button", {
      name: "Add",
    });

    fireEvent.change(input, {
      target: { value: "Test Task" },
    });
    fireEvent.click(addButton);

    expect(
      screen.getByText("Test Task")
    ).toBeInTheDocument();
  });
});
