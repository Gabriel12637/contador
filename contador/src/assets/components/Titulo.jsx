import React from 'react'
import './Titulo.css'
 function Titulo({texto,color}) {
  return (
    <p className={`Titulo-principal ${color}`}>
      {texto} 
    </p>
  )
}
export default Titulo