import React from "react"
import {useContext} from "react"
import {AuthContext} from "../context/AuthProvider"



export default function Profile(){

  // Create a useContext for using the Proovider variables
  const value = useContext(AuthContext)

  return(
    <>Welcome back MR. {value.user}</>
  )
}