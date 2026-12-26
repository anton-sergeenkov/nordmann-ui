import cn from "classnames"
import { SegmentedControl } from "@mantine/core"

import { checkTheme } from "../../../utils"

import styles from "./styles.module.css"

// https://mantine.dev/core/segmented-control/

export const options = {
  size: ["xs", "sm", "md", "lg", "xl"],
  theme: ["dark", "blue"],
}

type TSize = "xs" | "sm" | "md" | "lg" | "xl"
// Цвет плашки под выбранным пунктом: dark — тёмный, blue — акцентный, как у UiButton
type TTheme = "dark" | "blue"

export interface IUiSegmentedControlItem {
  value: string
  label: string
}

interface IProps {
  data: IUiSegmentedControlItem[]
  // value выбранного пункта
  value: string
  onChange: (value: string) => void
  // Размер шрифта и отступы пунктов — как в Mantine
  size?: TSize
  theme?: TTheme
  // Название переключателя для скринридера
  "aria-label"?: string
  className?: string
}

// Переключатель: пункты в ряд на светлой дорожке, выбранный — на цветной плашке.
// При выборе плашка плавно переезжает
const UiSegmentedControl: React.FC<IProps> = (props) => {
  const {
    data,
    value,
    onChange,
    size = "sm",
    theme = "dark",
    "aria-label": ariaLabel,
    className,
  } = props

  return (
    <SegmentedControl
      aria-label={ariaLabel}
      data={data}
      value={value}
      onChange={onChange}
      size={size}
      withItemsBorders={false}
      className={className}
      classNames={{
        root: cn(styles.root, checkTheme(theme, styles)),
        control: styles.control,
        label: styles.label,
        indicator: styles.indicator,
      }}
    />
  )
}

export default UiSegmentedControl
