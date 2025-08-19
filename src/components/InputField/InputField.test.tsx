import { render, screen } from "@testing-library/react";
import InputField from "./InputField";

test("renders InputField with label", () => {
    render(<InputField label="Username" placeholder="Enter name" />);
    expect(screen.getByText("Username")).toBeInTheDocument();
});
