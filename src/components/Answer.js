import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Card,
  CardContent, 
  Box,
  Button,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import useStateContext from "../hooks/useStateContext";

export default function Answer() {
  const location = useLocation();
  const navigate = useNavigate();
  const { context } = useStateContext();

  const { qnAnswers } = location.state || context.qnAnswers || [];

  return (
    <Box sx={{ maxHeight: "80vh", overflowY: "auto", p: 2 }}>
      {/* Back Button */}
      <Box sx={{ mb: 2 }}>
        <Button variant="outlined" onClick={() => navigate('/result')}>
          ← Back to Result
        </Button>
      </Box>

      {qnAnswers.map((qa, index) => (
        <Card key={index} sx={{ mb: 2 }}>
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography>
                Q{index + 1}: {qa.qninWords}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <CardContent>
                <Typography variant="subtitle1" sx={{ mb: 1 }}>Options:</Typography>
                {qa.options.map((opt, i) => {
                  let bgColor = "";
                  if (i + 1 === qa.answer) bgColor = "success.light";
                  if (i === qa.selected)
                    bgColor = i + 1 === qa.answer ? "success.light" : "error.light";

                  return (
                    <Box
                      key={i}
                      sx={{
                        p: 1,
                        mb: 1,
                        borderRadius: 1,
                        backgroundColor: bgColor,
                        border: "1px solid",
                        borderColor: "grey.300",
                      }}
                    >
                      <Typography>
                        {i + 1}. {opt}
                        {i === qa.selected ? " ← Your Choice" : ""}
                        {i + 1 === qa.answer ? " ← Correct Answer" : ""}
                      </Typography>
                    </Box>
                  );
                })}
              </CardContent>
            </AccordionDetails>
          </Accordion>
        </Card>
      ))}
    </Box>
  );
}
