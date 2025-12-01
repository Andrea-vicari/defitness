import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link } from "react-router-dom";
import logo from "../assets/logoDeFitness.svg"


function MenuBasso() {
  // Dark theme logics
  const count = useSelector((state) => state.counter.value)



  return (
    <>
       <div className="container">
    <header className="d-flex flex-wrap justify-content-center py-3 mb-0"> <a href="/"
            className="d-flex align-items-center mb-3 mb-md-0 me-md-auto link-body-emphasis text-decoration-none">
			<img src={logo} style={{width:200}}/></a>

    </header>
</div>

    </>
  )
}

export default MenuBasso