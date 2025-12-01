import React from 'react'
import { useSelector } from 'react-redux'

import { Link } from 'react-router-dom';

import portfolio from '../assets/allenamenti/allenamenti.json';

function ScegliLivello() {

  const themeType = useSelector((state) => state.counter.value)

  let bgType, textType;

  themeType == "ligth" ? bgType = "bg-ligth" : bgType = "bg-dark"
  themeType == "ligth" ? textType = "" : textType = "text-bg-dark"



  
  console.log("**///***//***")
  console.log(portfolio)

  // Clona array portfolio

  var portfolioCopy = [...portfolio];
  console.log("portfolioCopy")
  console.log(portfolioCopy)

  var arrayCategorie = []



   //Looppa in portfolioCopy e se prop == categoria pusha in arrayCategorie
   for (let i = 0; i < portfolioCopy.length; i++) {

    for (let keyprodotto in portfolioCopy[i]) {

      keyprodotto == "category" ? arrayCategorie.push(portfolioCopy[i][keyprodotto]) : true

      }
    }

	console.log(arrayCategorie)
	var arraySingoleCat = [];

	function eliminateDuplicates(arr) {
    const arrayClone = [...arr];

    let supportObject = {};


    for (let i = 0; i < arrayClone.length; i++) {
      supportObject[arrayClone[i]] = 0;
    }
    for (let i in supportObject) {
      arraySingoleCat.push((i));
    }

    return arraySingoleCat;
}

	// Chiamata alla funzione elimina duplic dall array
	eliminateDuplicates(arrayCategorie)
	console.log("****")
	console.log(arraySingoleCat)



  return (
    <React.Fragment>


      <section className={"py-3 mt-5" + " " + bgType + " " + textType}>

        <div className="container mt-0 pt-0">
		<div className="px-3">
				<div className="row mb-3 text-center py-5">
				{arraySingoleCat.map((e) => {
                return (
			  <Link className="col-sm-2 border mx-1 pt-3 mb-3"  key={e} to={`/singolacategoria/${e}`} state={e}>
			  <i className="fs-1 bi bi-arrow-right-circle"></i>
			  <p className="pt-3">{e}</p>

			  </Link>
			  )
              })}
				  

				</div>
			</div>
          </div>
      </section>

    </React.Fragment>
  )
}

export default ScegliLivello