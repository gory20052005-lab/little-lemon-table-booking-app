import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import App from "../App";

describe("Little Lemon Table Booking Form", () => {
  it("renders booking form fields and submit button", () => {
    render(<App />);

    expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /reserve table/i })
    ).toBeInTheDocument();
  });

  it("shows validation error when submitting empty required fields", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /reserve table/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      /please select a reservation date/i
    );
  });

  it("confirms booking when valid details are submitted", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/choose date/i), {
      target: { value: "2026-12-20" },
    });
    fireEvent.change(screen.getByLabelText(/full name/i), {
      target: { value: "Jory" },
    });
    fireEvent.click(screen.getByRole("button", { name: /reserve table/i }));

    expect(screen.getByRole("status")).toHaveTextContent(/booking confirmed/i);
    expect(screen.getByRole("status")).toHaveTextContent(/jory/i);
  });
});