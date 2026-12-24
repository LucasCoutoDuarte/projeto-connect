import { Outlet, ScrollRestoration } from 'react-router-dom'
import Footer from '../footer/Footer'
import Header from '../header/Header'
import l from './Layout.module.scss'

export default function Layout() {
  return (
    <div className={l.Layout}>
      <Header />
      <main className={l.content}>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}
