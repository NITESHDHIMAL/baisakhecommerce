import { Route, Routes } from 'react-router'
import './App.css'
import Home from './pages/Home'
import ProductView from './pages/ProductView'
import AddProudct from './pages/AddProudct'
import { ToastContainer } from 'react-toastify'
import Login from './pages/Login'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'

function App() {

  return (
    <>
      <ToastContainer />
      <Layout>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/:id' element={<Home />} />
          <Route path='/product/:id' element={<ProductView />} />
          <Route path='/addproduct' element={ <ProtectedRoute> <AddProudct /></ProtectedRoute>} />
          <Route path='/login' element={<Login />} />
        </Routes>
      </Layout>
    </>
  )
}

export default App
