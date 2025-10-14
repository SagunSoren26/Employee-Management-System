import React from 'react'

const Header = ({data}) => {
  console.log("header data",data);
  const logOut=()=>{
    localStorage.setItem('loggedInUser','');
    window.location.reload()
  }
  
  return (
    <div className='flex items-center justify-between'>
        <h1 className='text-2xl'>Hello <br /> <span className='text-3xl font-semibold'>{data.firstName} 👋</span></h1>
        <button onClick={logOut}className='bg-red-600 text-white px-5 py-2 rounded-sm text-lg  font-medium'>Log Out</button>
    </div>
  )
}

export default Header