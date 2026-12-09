import React from 'react'
import { useState } from 'react'

const UserInput = () => {
    const [name,setName]=useState("")

  return (
    <div>
        <input type="text" 
         value={name}
         onChange={(t)=>{setName(t.target.value)}}
         />
         
    </div>
  )
}

export default UserInput