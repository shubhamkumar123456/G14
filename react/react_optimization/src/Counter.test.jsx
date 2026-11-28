import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";

import App from "./CounterComp";

describe("Counter Application Testing", () => {

  it("should display heading", () => {
    render(<App />);

    expect(
      screen.getByText("Counter Application")
    ).toBeInTheDocument();
  });

  it("should display initial count as zero", () => {
    render(<App />);

    expect(
      screen.getByText("Count: 0")
    ).toBeInTheDocument();
  });

  it("should increment count", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      screen.getByRole("button", { name: "Increment" })
    );

    expect(
      screen.getByText("Count: 1")
    ).toBeInTheDocument();
  });

  it("should decrement count", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(
      screen.getByRole("button", { name: "Decrement" })
    );

    expect(
      screen.getByText("Count: -1")
    ).toBeInTheDocument();
  });

});
