import React from "react"
import {createContext} from "react"

// Create a context
export const AuthContext = createContext()

// Create a Context provider function

export default function AuthProvider({children}){
  // Access the userName from the DB currently we only have the static value
  const value = {user: "Bittu"}

  // wrapping the Children with the Provider
  return (
    <AuthContext.Provider value = {value}>
      {children}
    </AuthContext.Provider>
  )

  

}