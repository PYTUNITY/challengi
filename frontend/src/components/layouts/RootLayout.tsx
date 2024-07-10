import { Outlet } from 'react-router-dom'
import Header from '@/components/header/Header'
import Footer from '@/components/footer/Footer'
import './root-layout.scss'

function RootLayout() {
  return (
    <div className="layout">
      <Header />
      <main>
        {/* <Outlet /> */}
      </main>
      {/* <Footer /> */}
    </div>
  )
}

export default RootLayout
