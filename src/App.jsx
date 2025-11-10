
import './App.css'
import Navbar from '../src/Katicha/Navbar.jsx'
import Footer from '../src/Katicha/Footer.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from '../src/Katicha/About.jsx'
import Home from '../src/Katicha/Home.jsx'

function App() {
  let router = createBrowserRouter([
    {
      path: "/",
      element:<><Navbar/> <Home/></>
    },
        {
      path: "/about",
      element:<><Navbar/> <About/></>
    },
    
  ]);
  
  return (
    <>
    <RouterProvider router={router}/>
    <Footer/>

    </>
  )
}

export default App
