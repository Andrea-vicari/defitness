import React from 'react'
import {useState} from 'react';
import { useSelector, useDispatch } from 'react-redux'


function Footer() {

  const [visible, setVisible] = useState(false)
  // Dark theme logics
  const count = useSelector((state) => state.counter.value)

  const toggleVisible = () => {
    const scrolled = document.documentElement.scrollTop;
    if (scrolled > 300){
      setVisible(true)
    }
    else if (scrolled <= 300){
      setVisible(false)
    }
  };

  const scrollToTop = () =>{
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  
  console.log(count)

  window.addEventListener('scroll', toggleVisible);

  return (
    <React.Fragment>
    <footer className="d-flex flex-wrap justify-content-between align-items-center py-3 my-4 border-top" data-bs-theme={count}>
        <div className="col-md-4 d-flex align-items-center">
          <a href="/" className="mb-3 me-2 mb-md-0 text-decoration-none lh-1" aria-label="Bootstrap">
            <svg className="bi" width="30" height="24" aria-hidden="true">
              <use xlink:href="#bootstrap"></use>
            </svg>
          </a>
          <span className="mb-3 mb-md-0 text-body-secondary">© 2025 Company, Inc</span>
        </div>
        <ul className="nav col-md-4 justify-content-end list-unstyled d-flex">
          <li className="ms-3">
            <a className="text-body-secondary" href="#" aria-label="Instagram"><svg className="bi" width="24" height="24" aria-hidden="true">
                <use xlink:href="#instagram"></use></svg></a>
          </li>
          <li className="ms-3">
            <a className="text-body-secondary" href="#" aria-label="Facebook"><svg className="bi" width="24" height="24">
                <use xlink:href="#facebook"></use></svg></a>
          </li>
        </ul>
      </footer>
    </React.Fragment>
  )
}

export default Footer