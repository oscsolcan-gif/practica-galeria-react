import { Footer } from './common/components/Footer.jsx'
import { Header } from './common/components/Header.jsx'
import { GaleriaPage } from './galeria/pages/GaleriaPage.jsx'

function App() {
  return (
    <>
      <Header />
      <main>
        <GaleriaPage />
      </main>
      <Footer />
    </>
  )
}

export default App
