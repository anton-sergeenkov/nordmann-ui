import cn from "classnames"

import UiBadge from "../../data-display/UiBadge"
import UiAnchor from "../../navigation/UiAnchor"
import { cardClassName, cardHoverClassName } from "../../shared/card"

import styles from "./styles.module.css"

export interface IUiArticleCardsItem {
  title: string
  // Адрес статьи
  href: string
  description: string
  // Темы статьи: подписи плашек UiBadge
  tags?: string[]
}

interface IProps {
  data: IUiArticleCardsItem[]
  // Текст ссылки на статью
  label?: string
  className?: string
}

// Сетка карточек со статьями: темы, заголовок, описание и ссылка.
// При наведении карточка приподнимается
const UiArticleCards: React.FC<IProps> = (props) => {
  const { data, label = "Read article", className } = props

  return (
    <div className={cn(styles.container, className)}>
      {data.map((element, index) => {
        const { title, href, description, tags = [] } = element

        return (
          <article
            className={cn(cardClassName, cardHoverClassName, styles.card)}
            key={index}
          >
            {tags.length > 0 && (
              <div className={styles.tags}>
                {tags.map((tag, tagIndex) => (
                  <UiBadge key={tagIndex}>{tag}</UiBadge>
                ))}
              </div>
            )}

            <h3 className={styles.title}>{title}</h3>
            <p className={styles.description}>{description}</p>

            {/* aria-label: текст ссылки у всех карточек одинаковый,
                скринридеру нужно ещё и название статьи */}
            <div className={styles.link}>
              <UiAnchor
                href={href}
                theme="dark-arrow"
                aria-label={`${label}: ${title}`}
              >
                {label}
              </UiAnchor>
            </div>
          </article>
        )
      })}
    </div>
  )
}

export default UiArticleCards
