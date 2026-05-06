import React from 'react'
import Link from 'next/link'

export default function Students(){
  const students = [
    {id: "1", name :"Manu Sangwan"},
    {id: "2", name :"Tanu Sangwan"},
    {id: "3", name :"Shiva Sangwan"}
    
  ]
  return (
    <div>
      <h3>this page will have students data</h3>
      {students.map((s) => (
        <div key={s.id}>
          <Link href={`/students/${s.id}`}>{s.name}</Link>
        </div>
      ))}
      {/* <Link href="/">Home</Link> */}
    </div>
  )
}

