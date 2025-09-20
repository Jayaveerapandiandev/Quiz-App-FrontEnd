import { TextField, Typography } from '@mui/material';
import { Button , Box , Card , CardContent} from '@mui/material';
//import Center from './Center';
import React, { useEffect } from 'react';
import useForm from '../hooks/useForm';
import { createAPIEndpoint, ENDPOINTS } from '../api';
import useStateContext from '../hooks/useStateContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {

  const { context , setContext , resetContext } = useStateContext();
  const navigate = useNavigate();

  const getFreshModelObject = () => ({ name: '', email: '' });

  useEffect(() => { resetContext(); }, []);

  const { values , setValues, errors , setErrors , handleInputChange } = useForm(getFreshModelObject);
    
  const login = (e) =>{
    e.preventDefault();
    if(Validate()) {
      createAPIEndpoint(ENDPOINTS.Participants)
      .post(values)
      .then(res => {
        const id = res.data.participantId || res.data.ParticipantId;
        setContext({ participantId: id });
        navigate('/quiz');
      })
      .catch(err => console.log(err))
    }
  }

  const Validate = () => {
    let temp = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    temp.email = emailRegex.test(values.email) ? "" : "Enter Valid Email Address";
    const nameRegex = /^[a-zA-Z\s'-]{2,50}$/;
    temp.name = nameRegex.test(values.name) ? "" : "Enter Valid Name";
    setErrors(temp);
    return Object.values(temp).every(x=> x === "");
  }

  return (
    <Box sx={{ position: "relative", minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
      
      {/* Decorative floating shapes */}
      <div className="shape1"></div>
      <div className="shape2"></div>
      <div className="shape3"></div>

      <Card sx={{
        width: '400px',
        padding: 3,
        background: "rgba(30,30,30,0.85)",
        backdropFilter: "blur(10px)",
        borderRadius: 16,
        boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
        border: "1px solid rgba(255,255,255,0.1)",
        color: "#f0f0f0",
        textAlign: 'center'
      }}>
        <CardContent>
          <Typography variant='h3' sx={{ my: 3 }}>Quiz App</Typography>
          <Box sx={{
            '& .MuiTextField-root': { margin: 1, width: '90%' },
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}>
            <form noValidate autoComplete="off" onSubmit={login} style={{ width: '100%' }}>
              <TextField
                label="email"
                name="email"
                value={values.email}
                onChange={handleInputChange}
                variant="outlined"
                {...(errors.email ? { error: true, helperText: errors.email } : {})}
                sx={{ input: { color: "#f0f0f0" }, label: { color: "#f0f0f0" } }}
              />
              <TextField
                label="name"
                name="name"
                variant="outlined"
                value={values.name}
                onChange={handleInputChange}
                {...(errors.name ? { error: true, helperText: errors.name} : {})}
                sx={{ input: { color: "#f0f0f0" }, label: { color: "#f0f0f0" } }}
              />
              <Button
                type="submit"
                variant="contained"
                size="small"
                sx={{
                  width: 'auto',
                  minWidth: '90px',
                  marginTop: 2,
                  alignSelf: 'center',
                  color : '#FFFFFF', 
                  backgroundColor : '#32CD32',
                  '&:hover': { backgroundColor: '#28a428' }
                }}
              >
                Start
              </Button>
            </form>
          </Box>
        </CardContent>
      </Card>
    </Box>
  )
}
