import React from 'react'
import { CircularProgress,Box } from '@mui/material'

const LoadingSpinner = () => {
  return (
    <Box className="flex items-center justify-center h-full min-h-[200px]">
        <CircularProgress/>
    </Box>
  )
}

export default LoadingSpinner

