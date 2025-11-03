import {Toaster } from 'sonner'
import {BrowserRouter, Routes, Route} from 'react-router'
import Home from './pages/Home'
import NotFound from './pages/NotFound'



function App() {
  

  return (
    <>
    <BrowserRouter>
    <Toaster />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
