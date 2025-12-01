import React from 'react'
import CtaImg from "../assets/images/web-design-3411373_1280.jpg"
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import logo from "../assets/logoDeFitnessVert.svg"

function IntroHomePage() {

    const themeType = useSelector((state) => state.counter.value)
    let bgType, textType, buttonType;
    themeType == "ligth" ? bgType = "bg-body-tertiary" : bgType = "bg-dark"
    themeType == "ligth" ? textType = "" : textType = "text-bg-dark"
    themeType == "ligth" ? buttonType = "btn-outline-dark" : buttonType = "btn-outline-light"
  return (
    <React.Fragment>
        <div className={"px-4 py-5 text-center vh-75 align-middle" + " " + bgType + " " + textType}>
        <div className="py-5 align-middle">
          <img src={logo} style={{width:300}} className="mb-5"/>
          <div className="col-lg-6 mx-auto">
            <p className="fs-5 mb-4">
              Inizia ora il tuo allenamento
            </p>
            <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
              <Link type="button" to="/scegli-intro-page" className="btn btn-outline-primary btn-lg px-4 me-sm-3 fw-bold">
                Inizia
              </Link>

            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  )
}

export default IntroHomePage