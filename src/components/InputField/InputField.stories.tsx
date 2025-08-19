import type { Meta, StoryObj } from "@storybook/react";
import InputField from "./InputField";

const meta: Meta<typeof InputField> = {
    title: "Components/InputField",
    component: InputField,
};
export default meta;

export const Default: StoryObj<typeof InputField> = {
    args: {
        label: "Name",
        placeholder: "Enter your name",
        helperText: "Helper text here",
    },
};

export const Invalid: StoryObj<typeof InputField> = {
    args: {
        label: "Email",
        placeholder: "Enter email",
        invalid: true,
        errorMessage: "Invalid email address",
    },
};
