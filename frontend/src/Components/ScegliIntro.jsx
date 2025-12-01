import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import AllenamentoSpecifico from "../assets/images/AllenamentoSpecifico.jpg"
import AllenamentoSpecifico2 from "../assets/images/AllenamentoSpecifico2.jpg"
import ScegliLivello from "../assets/images/ScegliLivello.jpg"
import MenuBasso from '../Components/MenuBasso';

function ScegliIntro() {

    const themeType = useSelector((state) => state.counter.value)

    let bgType, textType;

    themeType == "ligth" ? bgType = "bg-ligth" : bgType = "bg-dark"
    themeType == "ligth" ? textType = "" : textType = "text-bg-dark"

    return (
        <React.Fragment>
		<MenuBasso />
				<div className="container mt-5">
					<div className="card mb-3">
					  <img src={AllenamentoSpecifico} className="card-img-top" alt="..." />
					  <div className="card-body">
						<h5 className="card-title">Scegli allenamenti per categoria</h5>
					    <Link href="#" className="btn btn-outline-primary" to="/scegli-categoria-page">Inizia ora</Link>
					  </div>

					</div>
					<div className="card mb-3">
					  <img src={AllenamentoSpecifico2} className="card-img-top" alt="..." />
					  <div className="card-body">
						<h5 className="card-title">Scegli allenamenti specifici</h5>
					    <Link href="#" className="btn btn-outline-primary" to="/scegli-categoria-page">Inizia ora</Link>
					  </div>

					</div>
					
					<div className="card mb-3">
					  <img src={ScegliLivello} className="card-img-top" alt="..." />
					  <div className="card-body">
						<h5 className="card-title">Scegli allenamenti per livello</h5>
					    <a href="#" className="btn btn-outline-primary">Inizia ora</a>
					  </div>

					</div>
				</div>
				

        </React.Fragment>
    )
}

export default ScegliIntro
