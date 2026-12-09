import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import ContactPage from './pages/ContactPage'
import { Bounce, ToastContainer } from 'react-toastify'
import AddPage from './pages/AddPage'


function App() {
  

  return (
    <>
    <Header/>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/my-contacts' element={<ContactPage/>}/>
      <Route path='/add-contact' element={<AddPage/>}/>
      <Route path='/:id/edit-contact' element={<AddPage/>}/>
     </Routes>
     <Footer/>
     <ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
transition={Bounce}
/>
    </>
  )
}

export default App
