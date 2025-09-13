import React from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import Banner from './Pages/Home/Banner'
// import ProductDetails from './pages/Details/ProductDetails'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Banner />} />
        {/* <Route path='/explore' element={<ProductDetails />} /> */}
      </Routes>
    </Router>
  )
}

export default App