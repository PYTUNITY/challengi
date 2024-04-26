import { createWithEqualityFn as create } from 'zustand/traditional'
import { shallow } from 'zustand/shallow'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

type ModalName = 'review'

interface Store {
  review: boolean
  showModal: (name: ModalName) => void
  hideModal: (name: ModalName) => void
  setModal: (name: ModalName, modalState: boolean) => void
}

const INITIAL_STATE = {
  review: false
}

const useModalsStore = create<Store>()(
  immer(
    devtools(
      (set) => ({
        ...INITIAL_STATE,

        showModal(name) {
          set((state) => {
            state[name] = true
          })
        },

        hideModal(name) {
          set((state) => {
            state[name] = false
          })
        },

        setModal(name, modalState) {
          set((state) => {
            state[name] = modalState
          })
        }
      }),
      {
        name: `${import.meta.env.VITE_APP_NAME} Zustand Store`,
        store: 'modals'
      }
    )
  ),
  shallow
)

export default useModalsStore
