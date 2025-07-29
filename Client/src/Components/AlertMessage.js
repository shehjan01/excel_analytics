import React from 'react'
import {Alert,AlertTitle} from '@mui/material'

const AlertMessage = ({type,message,title=''}) => {
    if(!message){
        return null;   
    }

    return (
    <Alert severity={type} className='mb-4'>
        {title && <AlertTitle>{title}</AlertTitle>}
        {message}
    </Alert>
  )
}

export default AlertMessage
