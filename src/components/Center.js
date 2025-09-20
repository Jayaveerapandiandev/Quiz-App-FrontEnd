import { Grid } from '@mui/material'
//import React from 'react'

export default function Center(props) {
  return (
    <Grid container direction='column' alignItems='center' justifyContent='center' sx={{minHeight : '100vh'}}>
          <Grid  size={{ xs: 7, sm: 3.5 }}>
                  {props.children}
          </Grid>
    </Grid>
  )
}
