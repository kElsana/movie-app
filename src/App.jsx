import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './pages/Navbar.jsx'
import Home from './pages/Home.jsx'
import WatchList from './pages/WatchList.jsx'
import MovieCard from './components/MovieCard.jsx'
import GenreFilter from './components/GenreFliter.jsx'

import {WatchListProvider} from './context/WatchListContext.jsx'

import {BrowserRouter, Routes, Route} from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <WatchListProvider>
     <BrowserRouter>
       <Navbar/>
         <Routes>
             <Route path='/' element={<Home/>} />
             <Route path='/watchlist' element={<WatchList/>} />
         </Routes>
     </BrowserRouter>
     </WatchListProvider>
    </>
  )
}

export default App
