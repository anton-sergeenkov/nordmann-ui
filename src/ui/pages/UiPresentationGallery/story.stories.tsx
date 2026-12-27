import type { Meta, StoryObj } from "@storybook/react-vite"

import UiPresentationGallery from "./UiPresentationGallery"

import day from "../../../../resources/img/gallery/day.svg"
import dayVertical from "../../../../resources/img/gallery/day-vertical.svg"
import evening from "../../../../resources/img/gallery/evening.svg"
import eveningVertical from "../../../../resources/img/gallery/evening-vertical.svg"
import morning from "../../../../resources/img/gallery/morning.svg"
import morningVertical from "../../../../resources/img/gallery/morning-vertical.svg"

const meta: Meta<typeof UiPresentationGallery> = {
  title: "Pages/UiPresentationGallery",
  component: UiPresentationGallery,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  args: {
    data: [
      { src: morning, alt: "Mountains in the morning" },
      { src: day, alt: "Mountains in the afternoon" },
      { src: evening, alt: "Mountains in the evening" },
    ],
  },
} satisfies Meta<typeof UiPresentationGallery>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

// Вертикальные картинки: ширина та же, высота по пропорциям
export const Vertical: Story = {
  args: {
    data: [
      { src: morningVertical, alt: "Mountains in the morning" },
      { src: dayVertical, alt: "Mountains in the afternoon" },
      { src: eveningVertical, alt: "Mountains in the evening" },
    ],
  },
}
