import { useLayoutEffect, useRef, useState } from "react"

import styles from "./styles.module.css"

interface IProps {
  children: React.ReactNode
}

// Уменьшенная копия компонента: помещается в карточку целиком, маленькие
// компоненты остаются в натуральную величину. Только картинка — inert убирает
// её из фокуса, кликов и скринридера
const Preview: React.FC<IProps> = (props) => {
  const { children } = props

  const boxRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useLayoutEffect(() => {
    const box = boxRef.current
    const stage = stageRef.current

    if (!box || !stage) return

    const updateScale = () => {
      const { paddingLeft, paddingTop } = getComputedStyle(box)
      const width = box.clientWidth - parseFloat(paddingLeft) * 2
      const height = box.clientHeight - parseFloat(paddingTop) * 2

      setScale(
        Math.min(1, width / stage.offsetWidth, height / stage.offsetHeight),
      )
    }

    // Размер меняется и после загрузки шрифта и картинок
    const observer = new ResizeObserver(updateScale)
    observer.observe(box)
    observer.observe(stage)

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={boxRef} className={styles.preview} inert>
      <div
        ref={stageRef}
        className={styles.stage}
        style={{ transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  )
}

export default Preview
