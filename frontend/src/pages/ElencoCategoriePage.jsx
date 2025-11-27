import React from 'react'
import ElencoCategorie from '../Components/ElencoCategorie';

function ServicePage() {
  return (
    <>
    <div className='container-fluid pt-5 mt-5 bg-stripe'>
      <div className='container text-center mt-5 pb-5'>
        <h1 className='display-2 text-white text-uppercase'>Services</h1>
      </div>
    </div>
    
    <ElencoCategorie />
    
    </>
  )
}

export default ServicePage