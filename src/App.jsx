import { useState } from 'react'
import Header from '../components/Header'
import Blogs from '../components/Blogs'
import React from 'react'
import Pagination from '../components/Pagination'
function App() {

  return (
    <div>
      <Header/>
      <Blogs/>
      <Pagination/>
    </div>
  )
}

export default App
