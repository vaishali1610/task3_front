import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import Dashboard from "./Dashboard";
import axios from "axios";
import { MemoryRouter } from "react-router-dom";

jest.mock("axios"); 

describe("Dashboard Component", () => {
  const studentsMock = [
    { id: 1, name: "Alice", email: "alice@mail.com", dob: "2025-10-21", role: "Student" },
    { id: 2, name: "Bob", email: "bob@mail.com", dob: "2025-10-22", role: "Student" },
  ];

  beforeEach(() => {
    localStorage.clear();
  });

  test("renders Add button for Teacher role", async () => {
    localStorage.setItem("token", "abc");
    localStorage.setItem("role", "Teacher");
    axios.get.mockResolvedValue({ data: studentsMock });

    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    );
    expect(await screen.findByText("Add Student")).toBeInTheDocument();
  });

  test("fetches and displays students", async () => {
    localStorage.setItem("token", "abc");
    localStorage.setItem("role", "Teacher");
    axios.get.mockResolvedValue({ data: studentsMock });

    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    );
    

    expect(await screen.findByText("Alice")).toBeInTheDocument();
    expect(await screen.findByText("Bob")).toBeInTheDocument();
  });

  test("opens add student dialog", async () => {
    localStorage.setItem("token", "abc");
    localStorage.setItem("role", "Teacher");
    axios.get.mockResolvedValue({ data: [] });

    render(<Dashboard />);
    fireEvent.click(await screen.findByText("Add Student/Teacher"));

    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("DOB")).toBeInTheDocument();
  });

  test("submits add student form", async () => {
    localStorage.setItem("token", "abc");
    localStorage.setItem("role", "Teacher");
    axios.get.mockResolvedValue({ data: [] });
    axios.post.mockResolvedValue({});

    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    );
    
    fireEvent.click(await screen.findByText("Add Student/Teacher"));

    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Charlie" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "charlie@mail.com" } });
    fireEvent.change(screen.getByLabelText("DOB"), { target: { value: "2025-10-23" } });

    await act(async () => {
      fireEvent.click(screen.getByText("Add"));
    });

    expect(axios.post).toHaveBeenCalledWith(
      "http://localhost:5110/api/Student",
      expect.objectContaining({
        name: "Charlie",
        email: "charlie@mail.com",
        dob: "2025-10-23",
      }),
      expect.any(Object)
    );
  });

  test("deletes a student", async () => {
    localStorage.setItem("token", "abc");
    localStorage.setItem("role", "Teacher");
    axios.get.mockResolvedValue({ data: studentsMock });
    axios.delete.mockResolvedValue({});
    window.confirm = jest.fn(() => true); 

    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    );
    
    const deleteBtns = await screen.findAllByText("Delete");
const deleteBtn = deleteBtns[0]; 

await act(async () => {
  fireEvent.click(deleteBtn);
});


    expect(axios.delete).toHaveBeenCalledWith(
      "http://localhost:5110/api/Student/1",
      expect.any(Object)
    );
  });
});


