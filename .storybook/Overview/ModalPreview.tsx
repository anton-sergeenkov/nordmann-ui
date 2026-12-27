import { MantineThemeProvider, Modal } from "@mantine/core"

import UiModal from "../../src/ui/feedback/UiModal"

import styles from "./styles.module.css"

// Окно остаётся внутри карточки: без портала и без влияния на страницу
const theme = {
  components: {
    Modal: Modal.extend({
      defaultProps: {
        withinPortal: false,
        lockScroll: false,
        closeOnEscape: false,
        // По умолчанию отступ считается от высоты экрана
        yOffset: 0,
        transitionProps: { duration: 0 },
      },
    }),
  },
}

// UiModal в карточке — открытый: закрытое окно ничего не показывает
const ModalPreview: React.FC = () => (
  <MantineThemeProvider theme={theme}>
    <div className={styles.modal}>
      <UiModal
        opened
        onClose={() => {}}
        title="Modal window"
        withCloseButton
        trapFocus={false}
      >
        Any content can be placed inside.
      </UiModal>
    </div>
  </MantineThemeProvider>
)

export default ModalPreview
