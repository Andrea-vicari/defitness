import React from 'react'
import { useSelector } from 'react-redux'

import { Link, useLocation } from 'react-router-dom';

import tuttiAllenamenti from '../assets/allenamenti/allenamenti.json';

var singolaCat

function SingolaCategoria() {

  const themeType = useSelector((state) => state.counter.value)

  let bgType, textType;

  themeType == "ligth" ? bgType = "bg-ligth" : bgType = "bg-dark"
  themeType == "ligth" ? textType = "" : textType = "text-bg-dark"
 
    let clicked = useLocation();

  singolaCat = clicked.state

  console.log('SINGOLA CATEGORIA DA MOSTRARE')
  console.log(singolaCat)
   

  
  console.log("**///***//***")
  console.log(tuttiAllenamenti)

  // Clona array tuttiAllenamenti

  var tuttiAllenamentiCopy = [...tuttiAllenamenti];
  console.log("tuttiAllenamentiCopy")
  console.log(tuttiAllenamentiCopy)

  var arraySingolaCategoria = []

   
   
   tuttiAllenamentiCopy.forEach(allenamento => {
	console.log("destruttturazione")
	console.log(allenamento)
	 allenamento.category !== singolaCat ? delete tuttiAllenamentiCopy.allenamento : false
     console.log(`NOME: ${allenamento.name}, FORCE: ${allenamento.force}, CATEGORY: ${allenamento.category}`);
});
 
   tuttiAllenamentiCopy.forEach((allenamento,index) => {
	
	 if(allenamento.category !== singolaCat){
	  tuttiAllenamentiCopy.splice(index,1)
	 }
});
 

 /* Guarda questo esempio
 let array = [
   { id: 1, name: 'John' },
   { id: 2, name: 'Jane' },
   { id: 3, name: 'Doe' }
];
array.forEach((item, index) => {
   if (item.id === 2) {
       array.splice(index, 1);
   }
});
console.log(array); // Output: [{ id: 1, name: 'John' }, { id: 3, name: 'Doe' }]
*/

  
  console.log("SONO ARRAY SINGOLA CAT")
  console.log(tuttiAllenamentiCopy)


  return (
    <React.Fragment>


      <section className={"py-3 mt-5" + " " + bgType + " " + textType}>

        <div className="container mt-0 pt-0">
		<div className="px-3">
				<div className="row mb-3 text-center py-5">
				{tuttiAllenamentiCopy.map((e) => {
                return (
			  
			   <div className="card mb-3" key={e}>
				  <div className="card-body">
					<h5 className="card-title">{e.name}</h5>
					<h6 className="card-subtitle mb-2 text-body-secondary">{e.category}</h6>
					<p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
					<a href="#" className="card-link">Card link</a>
					<a href="#" className="card-link">Another link</a>
				  </div>
				</div>

			  )
              })}
				  

				</div>
			</div>
          </div>
      </section>

    </React.Fragment>
  )
}

export default SingolaCategoria


