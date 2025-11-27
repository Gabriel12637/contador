import React from 'react'
import { useState } from 'react'
import "./Contador.css"
 function Contador() {
    const[numero,actualizarNumero] =useState(0)
    const incrementar=()=>{
        actualizarNumero(numero+1)
    }
    const decrementar=()=>{
        actualizarNumero(numero-1)
    }
  return (
    <>
      <div className='contador'>
        <button onClick={incrementar}>-</button>
        <p>{numero}</p>
        <button onClick={decrementar}>+</button>
      </div>
    </>
  )
}
export default  Contador