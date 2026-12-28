import { useState } from "react"
import cn from "classnames"
import { checkTheme } from "../../../utils"
import UiAnchor from "../../navigation/UiAnchor"
import type { TTheme as TThemeUiAnchor } from "../../navigation/UiAnchor"
import UiOptions from "../../navigation/UiOptions"
import type { TTheme as TThemeUiOptions } from "../../navigation/UiOptions"
import { cardClassName, cardHoverClassName } from "../../shared/card"
import type { IStaticImageData } from "../../../types/common"

import styles from "./styles.module.css"

export const options = {
  theme: ["light", "dark", "blue-violet", "green-yellow"],
  fit: ["contain", "cover"],
}

type TTheme = "light" | "dark" | "blue-violet" | "green-yellow"

// contain — картинка видна целиком (логотипы), cover — заполняет всё место,
// лишнее обрезается (фото, скриншоты)
type TFit = "contain" | "cover"

interface IUiProjectCardsItemLink {
  label: string
  href: string
}

export interface IUiProjectCardsItem {
  title: string
  // Адрес ссылки-логотипа
  href: string
  // Логотип: импорт или адрес файла
  src: IStaticImageData | string
  description: string
  // Ссылки: ряд внизу карточки (withLinks) и меню ⋮ (withOptions)
  links?: IUiProjectCardsItemLink[]
}

interface IProps {
  data: IUiProjectCardsItem[]
  theme?: TTheme
  // Как картинка вписана в карточку
  fit?: TFit
  // Тема ссылок внизу карточки (см. UiAnchor)
  themeLink?: TThemeUiAnchor
  // Ряд ссылок внизу карточки
  withLinks?: boolean
  // Кнопка ⋮ в углу карточки: меню с теми же ссылками
  withOptions?: boolean
  // Тема кнопки ⋮ (см. UiOptions): dark — для тёмных картинок
  themeOptions?: TThemeUiOptions
  className?: string
  // Классы внутренних элементов: item — карточка
  classNames?: { item?: string }
}

// Сетка карточек: логотип, заголовок, описание и ссылки.
// При наведении карточка приподнимается
const UiProjectCards: React.FC<IProps> = (props) => {
  const {
    data,
    theme = "light",
    fit = "contain",
    themeLink = "dark-arrow",
    withLinks = true,
    withOptions = false,
    themeOptions = "light",
    className,
    classNames,
  } = props

  // Номер карточки, у которой открыто меню ⋮
  const [openedIndex, setOpenedIndex] = useState<number | null>(null)

  const closeOptions = (index: number) =>
    setOpenedIndex((current) => (current === index ? null : current))

  return (
    <div
      className={cn(
        styles.gridContainer,
        checkTheme(theme, styles),
        styles[`fit--${fit}`],
        className,
      )}
    >
      {data.map((element, index) => {
        const { title, href, src, description, links = [] } = element

        return (
          <div
            className={cn(
              cardClassName,
              cardHoverClassName,
              styles.gridItem,
              classNames?.item,
            )}
            key={index}
            // Меню закрывается, когда курсор ушёл и с карточки, и с меню.
            // Меню рендерится в конце body, но для React оно внутри карточки:
            // при переходе курсора на меню это событие не срабатывает
            onMouseLeave={() => closeOptions(index)}
          >
            <a
              href={href}
              className={styles.logo}
              target="_blank"
              rel="noreferrer"
            >
              {/* alt — название: у ссылки-логотипа нет другого текста */}
              <img
                className={styles.logoImg}
                src={typeof src === "string" ? src : src.src}
                alt={title}
              />
            </a>

            <div className={styles.gridContent}>
              <h3 className={styles.header}>{title}</h3>
              <div className={styles.description}>{description}</div>

              {withLinks && links.length > 0 && (
                <div className={styles.links}>
                  {links.map((link, indexLink) => (
                    <UiAnchor
                      href={link.href}
                      theme={themeLink}
                      key={indexLink}
                    >
                      {link.label}
                    </UiAnchor>
                  ))}
                </div>
              )}

              {withOptions && links.length > 0 && (
                // label — название карточки: кнопки ⋮ отличаются для скринридера
                <UiOptions
                  className={styles.options}
                  data={links}
                  theme={themeOptions}
                  label={title}
                  opened={openedIndex === index}
                  onChange={(opened) =>
                    opened ? setOpenedIndex(index) : closeOptions(index)
                  }
                />
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default UiProjectCards
