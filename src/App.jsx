import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from 'react-router-dom'
import Layout from './components/Layout/Layout'
import RequireAuth from './components/RequireAuth/RequireAuth'
import AuthProvider from './contexts/AuthProvider'
import AvisoPage from './pages/AvisoPage/AvisoPage'
import CadastroPage from './pages/CadastroPage/CadastroPage'
import ConfiguracoesPage from './pages/ConfiguracoesPage/ConfiguracoesPage'
import CriarContaPage from './pages/CriarContaPage/CriarContaPage'
import DoacaoPage from './pages/DoacaoPage/DoacaoPage'
import EntrarPage from './pages/EntrarPage/EntrarPage'
import EventosPage from './pages/EventosPage/EventosPage'
import HomePage from './pages/HomePage/HomePage'
import MentoriaPage from './pages/MentoriaPage/MentoriaPage'
import PainelPage from './pages/PainelPage/PainelPage'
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
      <Route element={<EntrarPage />} path="entrar" />
      <Route element={<CriarContaPage />} path="criar-conta" />
      <Route element={<CadastroPage />} path="cadastro" />
      <Route element={<RequireAuth />}>
        <Route element={<UsuarioPage />} path="perfil" />
        <Route element={<ConfiguracoesPage />} path="configuracoes" />
        <Route element={<PainelPage />} path="painel" />
      </Route>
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
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}
