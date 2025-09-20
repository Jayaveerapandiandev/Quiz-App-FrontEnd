import { useEffect, useRef, useState } from "react";
import { createAPIEndpoint, ENDPOINTS } from "../api";
import { Card, CardContent, Typography, List, ListItemButton, CardHeader , Box, LinearProgress } from "@mui/material";
import { getFormattedTime } from "../helper";
import useStateContext from "../hooks/useStateContext";
import { useNavigate } from "react-router-dom";

export default function Quiz() {
  const [qns, setQns] = useState([]);
  const [qnIndex, setQnIndex] = useState(0);
  const [timeTaken, setTimeTaken] = useState(0);
  const {context , setContext} = useStateContext();

  const timerRef = useRef(null);
  const navigate = useNavigate();

  const startTimer = () => {
    if (timerRef.current) return; 
    timerRef.current = setInterval(() => {
      setTimeTaken(prev => prev + 1);
    }, 1000);
  };

  const updateAnswer = (qnid , optionsIdx) => {
    const temp = [...context.selectedOptions]
    temp.push({ qnid, selected : optionsIdx })

    if(qnIndex < 14) {
      setContext({ selectedOptions:[...temp] })
      setQnIndex(qnIndex + 1)
    } else {
      setContext({ selectedOptions:[...temp], timeTaken })
      navigate('/result');
    }
  }

  useEffect(() => {
    setContext({ timeTaken :0, selectedOptions : [] })
    createAPIEndpoint(ENDPOINTS.Question)
      .fetch()
      .then(res => { setQns(res.data); startTimer(); })
      .catch(err => console.log(err));

    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <Box sx={{ position: "relative", minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
      
      {/* Decorative floating shapes */}
      <div className="shape1"></div>
      <div className="shape2"></div>
      <div className="shape3"></div>

      {qns.length !== 0 && (
        <Card sx={{
          maxWidth: 640, mx: "auto", mt: 5,
          background: "rgba(30,30,30,0.85)",
          backdropFilter: "blur(10px)",
          borderRadius: 16,
          boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
          border: "1px solid rgba(255,255,255,0.1)",
          color: "#f0f0f0",
          '& .MuiCardHeader-action': { m: 0 , alignSelf : 'center' }
        }}>
          <CardHeader
            title={`Question ${qnIndex + 1} of 15`}
            action={<Typography>{getFormattedTime(timeTaken)}</Typography>}
          />
          <Box>
            <LinearProgress color="success" variant="determinate" value={(qnIndex+1)*100/15} />
          </Box>
          <CardContent>
            <Typography variant="h6">{qns[qnIndex].qninWords}</Typography>
            <List>
              {qns[qnIndex].options.map((item, idx) => (
                <ListItemButton
                  disableRipple
                  key={idx}
                  onClick={() => updateAnswer(qns[qnIndex].qnid , idx)}
                  sx={{ color: "#f0f0f0", mb: 1, borderRadius: 1, '&:hover': { background: "rgba(255,255,255,0.05)" } }}
                >
                  <div>
                    <b>{String.fromCharCode(65 + idx) + " . "}</b>{item}
                  </div>
                </ListItemButton>
              ))}
            </List>
          </CardContent>
        </Card>
      )}
    </Box>
  );
}
