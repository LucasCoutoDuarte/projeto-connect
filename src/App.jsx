import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from 'react-router-dom'
import Layout from './components/Layout/Layout'
import AvisoPage from './pages/AvisoPage/AvisoPage'
import DoacaoPage from './pages/DoacaoPage/DoacaoPage'
import EventosPage from './pages/EventosPage/EventosPage'
import HomePage from './pages/HomePage/HomePage'
import MentoriaPage from './pages/MentoriaPage/MentoriaPage'
import UsuarioPage from './pages/UsuarioPage/UsuarioPage'
import VolutariadoPage from './pages/VolutariadoPage/VolutariadoPage'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<Layout />} path="/">
      <Route element={<HomePage />} index />
      <Route element={<DoacaoPage />} path="doacao" />
      <Route element={<VolutariadoPage />} path="voluntariado" />
      <Route element={<MentoriaPage />} path="mentoria" />
      <Route element={<EventosPage />} path="eventos-e-palestras" />
      <Route element={<UsuarioPage />} path="perfil" />
      <Route
        element={
          <AvisoPage
            text="As configurações de conta ainda não estão disponíveis."
            title="Configurações de conta"
          />
        }
        path="configuracoes"
      />
      <Route
        element={
          <AvisoPage
            text="O login ainda não está disponível, então não há sessão para encerrar."
            title="Sair"
          />
        }
        path="sair"
      />
      <Route
        element={
          <AvisoPage
            text="O cadastro de empresas ainda não está disponível."
            title="Cadastrar empresa"
          />
        }
        path="cadastro"
      />
      <Route
        element={
          <AvisoPage
            text="O endereço pode ter mudado ou sido digitado errado."
            title="Página não encontrada"
          />
        }
        path="*"
      />
    </Route>
  )
)

export default function App() {
  return <RouterProvider router={router} />
}
