import React from 'react'
import { FaSearch } from "react-icons/fa"
import { Link } from 'react-router-dom'
function Navbar() {
  return (
    <div className='flex justify-around items-center  h-10 bg-orange-400'>
        <div>
            <Link to="/"><h1>Katicha </h1></Link>
        </div>
        <div className='flex items-center gap-2 bg-white rounded-md pr-2'>
            <input className='border-none bg-white outline-none rounded-md px-2' type="text" placeholder='search' />
            <button className='text-orange-500'><FaSearch /></button>
        </div>
        <div className='flex justify-evenly w-60'>
          <Link className='list-none' to="/" ><li>Home</li></Link>
          <Link className='list-none' to="/about"><li>About</li></Link>
        </div>

    </div>
  )
}
export default Navbar