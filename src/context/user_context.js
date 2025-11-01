import { StyleSheet, Text, View, } from 'react-native'
import React,{createContext, useState, useContext} from 'react'

const UserContext = createContext();

export const UserProvider = ({children})=>{
   const [user, setUser] = useState(
    {
        name: '',
        email :'',
        profile : ''
     }
   );
   
   const onEdit = (newUserData) =>{
      setUser((prevUser) => ({
      ...prevUser,
      ...newUserData, 
    }));
   }

   return <UserContext.Provider  value = {{user, onEdit}}>
   {children}
   </UserContext.Provider>
}
export const useUserContext = () => useContext(UserContext);
