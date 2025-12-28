"use client"

import { useSession } from 'next-auth/react'


export default function User() {

     const session = useSession()
    console.log(session)

  return (
    <div>
        <h1>User client</h1>
        <div className=" border-2 ">{JSON.stringify(session)}</div>
    </div>
  )
}
