import { Route, Routes } from 'react-router'
import './App.css'
import Home from './pages/Home'
import ProductView from './pages/ProductView'
import AddProudct from './pages/AddProudct'
import { ToastContainer } from 'react-toastify'

function App() {

  return (
    <>

      <ToastContainer />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/:id' element={<Home />} />
        <Route path='/product/:id' element={<ProductView />} />
        <Route path='/addproduct' element={<AddProudct />} />
      </Routes>

    </>
  )
}

export default App
