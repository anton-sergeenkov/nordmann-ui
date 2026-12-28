import type { Meta, StoryObj } from "@storybook/react-vite"

import UiArticleCards from "./UiArticleCards"

const meta: Meta<typeof UiArticleCards> = {
  title: "Cards/UiArticleCards",
  component: UiArticleCards,
  tags: ["autodocs"],
  argTypes: {
    data: {
      control: false,
    },
  },
  args: {
    label: "Read article",
    // Тексты разной длины: ссылки всё равно на одной линии внизу карточек
    data: [
      {
        title: "Practical ways to use CSS variables",
        href: "https://example.com/css-variables",
        description:
          "CSS Custom Properties are supported by all popular browsers. The article covers the main ways to use them: themes, adaptive layouts and values set from JavaScript.",
        tags: ["CSS", "JavaScript"],
      },
      {
        title: "Basic Promise tasks in JavaScript",
        href: "https://example.com/promise",
        description: "Tasks on Promise that are often asked at interviews.",
        tags: ["JavaScript"],
      },
      {
        title: "Writing documentation with VuePress",
        href: "https://example.com/vuepress",
        description:
          "VuePress is a minimalistic static site generator for technical documentation. In the article we build a small documentation site.",
        tags: ["Vue.js", "VuePress"],
      },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ backgroundColor: "#fff", padding: "20px" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UiArticleCards>

export default meta

type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: {},
}

export const WithoutTags: Story = {
  args: {
    label: "Open",
    data: [
      {
        title: "Release notes",
        href: "https://example.com/release-notes",
        description: "What has changed in the latest version.",
      },
      {
        title: "Migration guide",
        href: "https://example.com/migration",
        description: "How to move a project to the new version step by step.",
      },
    ],
  },
}
