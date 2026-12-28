import type { Meta, StoryObj } from "@storybook/react-vite"

import UiOptions from "./UiOptions"

import photoImage from "../../../../resources/img/avatar-ai.jpg"

const meta: Meta<typeof UiOptions> = {
  title: "Navigation/UiOptions",
  component: UiOptions,
  tags: ["autodocs"],
  args: {
    data: [
      { label: "Instagram", href: "https://www.instagram.com/" },
      { label: "YouTube", href: "https://www.youtube.com/" },
    ],
  },
  decorators: [
    (Story) => (
      <div
        style={{ backgroundColor: "#fff", padding: "20px", height: "200px" }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiOptions>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

// Поверх картинки: фон кнопки полупрозрачный
export const OnImage: Story = {
  decorators: [
    (Story) => (
      <div
        style={{
          width: "200px",
          height: "160px",
          padding: "10px",
          background: `url(${photoImage}) center / cover`,
        }}
      >
        <Story />
      </div>
    ),
  ],
}
