import { render, screen } from "@testing-library/react";
import DataTable, { Column } from "./DataTable";

interface User {
    id: number;
    name: string;
    email: string;
}

const columns: Column<User>[] = [
    { key: "name", title: "Name", dataIndex: "name", sortable: true },
    { key: "email", title: "Email", dataIndex: "email", sortable: true },
];

const data: User[] = [
    { id: 1, name: "Asif", email: "asif@example.com" },
];

test("renders DataTable with data", () => {
    render(<DataTable<User> data={data} columns={columns} />);
    expect(screen.getByText("Asif")).toBeInTheDocument();
});
