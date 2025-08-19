import type { Meta, StoryObj } from "@storybook/react";
import DataTable, { Column } from "./DataTable";

interface User {
    id: number;
    name: string;
    email: string;
}

const meta: Meta<typeof DataTable<User>> = {
    title: "Components/DataTable",
    component: DataTable<User>,
};
export default meta;

const columns: Column<User>[] = [
    { key: "name", title: "Name", dataIndex: "name", sortable: true },
    { key: "email", title: "Email", dataIndex: "email", sortable: true },
];

const data: User[] = [
    { id: 1, name: "Asif", email: "asif@example.com" },
    { id: 2, name: "Rahul", email: "rahul@example.com" },
    { id: 3, name: "Neha", email: "neha@example.com" },
];

export const Default: StoryObj<typeof DataTable<User>> = {
    args: {
        data,
        columns,
        selectable: true,
    },
};
