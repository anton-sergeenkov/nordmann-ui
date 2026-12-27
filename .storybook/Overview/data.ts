import type { Meta, StoryObj } from "@storybook/react-vite"
import { toId } from "storybook/internal/csf"

interface IStoryModule {
  default: Meta
  Basic: StoryObj
}

export interface IOverviewItem {
  // Название компонента: UiButton
  name: string
  // Страница Docs компонента в Storybook
  docsId: string
  Component: React.ElementType
  // Пропсы истории Basic
  args: Record<string, unknown>
  // Текущий путь для активного пункта меню
  pathname?: string
}

export interface IOverviewCategory {
  name: string
  items: IOverviewItem[]
}

// Порядок категорий — как в сайдбаре (storySort в preview.tsx). Общего списка нет:
// storySort Storybook читает без запуска кода, импорт там не работает.
// Категория, которой здесь нет, встаёт в конец
const ORDER = [
  "Navigation",
  "Data Display",
  "Feedback",
  "Form",
  "Layout",
  "Cards",
  "Profile",
  "QR",
  "Pages",
]

// Все истории ui-kit: новый компонент появляется на странице сам
const modules = import.meta.glob<IStoryModule>(
  "../../src/ui/*/*/story.stories.tsx",
  { eager: true },
)

// Пропсы истории Basic. Значения из списка в Controls заменяются настоящими:
// logo: "GitHub" → иконка (mapping в argTypes)
const getArgs = (meta: Meta, story: StoryObj): Record<string, unknown> =>
  Object.fromEntries(
    Object.entries({ ...meta.args, ...story.args }).map(([name, value]) => {
      const mapping = meta.argTypes?.[name]?.mapping

      return [name, mapping && value in mapping ? mapping[value] : value]
    }),
  )

const getCategories = (): IOverviewCategory[] => {
  const categories = new Map<string, IOverviewItem[]>(
    ORDER.map((name) => [name, []]),
  )

  Object.values(modules).forEach(({ default: meta, Basic }) => {
    const { title, component, parameters } = meta

    if (!title || !component) return

    // "Form/UiButton" → категория и название
    const [category, name] = title.split("/")

    const item: IOverviewItem = {
      name,
      docsId: toId(title, "docs"),
      Component: component,
      args: getArgs(meta, Basic),
      pathname: Basic.parameters?.pathname ?? parameters?.pathname,
    }

    categories.set(category, [...(categories.get(category) ?? []), item])
  })

  return [...categories]
    .map(([name, items]) => ({ name, items }))
    .filter(({ items }) => items.length > 0)
}

export const CATEGORIES = getCategories()
