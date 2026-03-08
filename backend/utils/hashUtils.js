"use client"

import { useEffect, useState } from "react"

export default function Home() {

  const [assets,setAssets] = useState([])

  useEffect(()=>{

    fetch("http://localhost:5000/assets")
      .then(res=>res.json())
      .then(data=>setAssets(data))

  },[])

  return (

    <div>

      <h1>ProofAlive</h1>

      <p>Decentralized preservation for digital resources</p>

      {assets.map((a:any)=>(
        <div key={a._id}>
          <h3>{a.title}</h3>
          <p>{a.description}</p>
        </div>
      ))}

    </div>
  )
}