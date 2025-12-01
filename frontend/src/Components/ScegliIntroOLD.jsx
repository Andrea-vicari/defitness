import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

function ScegliIntro() {

    const themeType = useSelector((state) => state.counter.value)

    let bgType, textType;

    themeType == "ligth" ? bgType = "bg-ligth" : bgType = "bg-dark"
    themeType == "ligth" ? textType = "" : textType = "text-bg-dark"

    return (
        <React.Fragment>
            <section id="services" className={"py-3" + " " + bgType + " " + textType}>

                <div className="container">

                    
                    <div className="row services mt-5 pt-5">
                        <Link className="col-sm-3 item text-center" to="/scegli-categoria-page">
                        
                            <div className="icon bg-primary">
                                <i className="bi bi-clipboard2-check"></i>
                                
                            </div>
                            <h3 className="text-black">Categoria</h3>
                            
                            <p>Scelgli allenamento per categoria</p>
                        </Link>
						<hr/>
						<div className="col-sm-3 item text-center">
                            <div className="icon bg-primary">
                                <i className="bi bi-bar-chart"></i>
                                
                            </div>
                            <h3>Livello</h3>
                            <p>Scelgli allenamento per livello</p>
                        </div>
                        
                    </div>


                </div>

            </section>

        </React.Fragment>
    )
}

export default ScegliIntro
