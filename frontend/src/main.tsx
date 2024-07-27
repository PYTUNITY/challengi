import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import {store} from './reduxStore/store'
import { Provider } from 'react-redux'
const rootElem = document.getElementById('root')!
const root = createRoot(rootElem)

root.render(
    <Provider store={store}>
        <App />
    </Provider>
)
