import cn from "classnames"

import type { IStaticImageData } from "../../../types/common"

import styles from "./styles.module.css"

// Аналога в Mantine нет, одна картинка: https://mantine.dev/core/image/

export interface IUiPresentationGalleryItem {
  // Картинка: импорт или адрес
  src: IStaticImageData | string
  // Описание для скринридера
  alt: string
}

interface IProps {
  data: IUiPresentationGalleryItem[]
  className?: string
}

// Лента картинок одна под другой на тёмном фоне: слайды, фотографии
const UiPresentationGallery: React.FC<IProps> = (props) => {
  const { data, className } = props

  return (
    <div className={cn(styles.container, className)}>
      {data.map(({ src, alt }, index) => {
        // Размеры известны только у импорта в Next.js: по ним браузер оставляет
        // место под картинку, и страница не прыгает при загрузке
        const image = typeof src === "string" ? { src } : src

        return (
          <img
            key={index}
            className={styles.img}
            src={image.src}
            width={"width" in image ? image.width : undefined}
            height={"height" in image ? image.height : undefined}
            alt={alt}
            loading="lazy"
          />
        )
      })}
    </div>
  )
}

export default UiPresentationGallery
