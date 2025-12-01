import React from 'react'
import { useSelector} from 'react-redux'
import ScegliCategoria from '../Components/ScegliCategoria';

function ElencoCategorie() {
    const themeType = useSelector((state) => state.counter.value)

    let bgType, textType;

    themeType == "ligth" ? bgType = "bg-ligth" : bgType = "bg-dark"
    themeType == "ligth" ? textType = "" : textType = "text-bg-dark"

  return (
    <React.Fragment>
        <ScegliCategoria />
       
    </React.Fragment>
  )
}

export default ElencoCategorie
