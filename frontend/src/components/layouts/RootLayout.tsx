import { Outlet } from 'react-router-dom'
import Header from '@/components/header/Header'
import Footer from '@/components/footer/Footer'
import './root-layout.scss'

function RootLayout() {
  return (
    <div className="layout">
      <div className="container">
        <Header />
        <main>
          <Outlet />
        </main>
      </div>
      {/* <Footer /> */}
    </div>
  )
}

export default RootLayout
