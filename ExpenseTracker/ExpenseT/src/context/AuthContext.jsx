import React, { createContext, useState } from 'react'
const AuthStore =  createContext();
function AuthContext({children}) {
    const [user , setUser] = useState()
  return (
    <AuthStore.Provider value={{user}}>
      {children}
    </AuthStore.Provider>
  )
}

export default AuthContext
