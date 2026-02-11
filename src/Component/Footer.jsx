import React from 'react'

const Footer = () => {
  return (
    <>
     <footer className="bg-dark text-white text-center py-2 fixed-bottom">
      © {new Date().getFullYear()} EasyApply
    </footer>
    </>
  )
}

export default Footer