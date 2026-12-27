import { useContext } from "react"
import cn from "classnames"
import { DocsContext } from "@storybook/addon-docs/blocks"
import { NAVIGATE_URL } from "storybook/internal/core-events"

import UiProvider from "../../src/provider/UiProvider"
import UiSectionTitle from "../../src/ui/layout/UiSectionTitle"
import StoryLink from "../StoryLink"
import ModalPreview from "./ModalPreview"
import Preview from "./Preview"
import { CATEGORIES } from "./data"

import styles from "./styles.module.css"

// Главная страница Storybook: все компоненты ui-kit по категориям
const Overview: React.FC = () => {
  const { channel } = useContext(DocsContext)

  // Обычный клик переключает страницу без перезагрузки Storybook,
  // клик с Ctrl или Cmd открывает её в новой вкладке
  const onClick = (event: React.MouseEvent, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return

    event.preventDefault()
    channel.emit(NAVIGATE_URL, path)
  }

  return (
    // sb-unstyled отключает стили страниц Docs
    <div className={cn(styles.wrapper, "sb-unstyled")}>
      <UiProvider>
        <UiSectionTitle
          order={1}
          title="Nordmann Ui-Kit"
          description="Ui-Kit for React: components based on Mantine"
        />
      </UiProvider>

      {CATEGORIES.map(({ name: category, items }) => (
        <section key={category} className={styles.category}>
          <h2 className={styles.categoryTitle}>
            {category} <span className={styles.count}>{items.length}</span>
          </h2>

          <ul className={styles.grid}>
            {items.map(({ name, docsId, Component, args, pathname }) => {
              const path = `?path=/docs/${docsId}`

              return (
                <li key={name} className={styles.card}>
                  <Preview>
                    <UiProvider linkComponent={StoryLink} pathname={pathname}>
                      {name === "UiModal" ? (
                        <ModalPreview />
                      ) : (
                        <div
                          className={cn({
                            [styles.page]: name === "UiPage",
                            [styles.avatar]: name === "UiAvatar",
                          })}
                        >
                          <Component {...args} />
                        </div>
                      )}
                    </UiProvider>
                  </Preview>

                  <a
                    className={styles.link}
                    href={`./${path}`}
                    target="_top"
                    onClick={(event) => onClick(event, path)}
                  >
                    {name}
                  </a>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </div>
  )
}

export default Overview
