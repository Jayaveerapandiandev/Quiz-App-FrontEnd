import React, { useState, useEffect } from "react";
import useStateContext from "../hooks/useStateContext";
import { createAPIEndpoint, ENDPOINTS } from "../api";
import { getFormattedTime } from "../helper";

import { Card, CardContent, CardMedia, Typography, CircularProgress, Box, Button, Stack, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Result() {
  const { context, setContext } = useStateContext();
  const [score, setScore] = useState(0);
  const [qnAnswers, setQnAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert , setAlert] = useState(false);

  const SUCCESS_THRESHOLD = 13;
  const SAD_THRESHOLD = 5;
  const navigate = useNavigate();

  // Fetch answers
  useEffect(() => {
    const ids = context.selectedOptions.map(x => x.qnid);

    createAPIEndpoint(ENDPOINTS.getAnswers)
      .post(ids)
      .then(res => {
        const qna = context.selectedOptions.map(x => ({
          ...x,
          ...(res.data.find(y => y.qnid === x.qnid) || {})
        }));
        setQnAnswers(qna);
        setContext(prev => ({ ...prev, qnAnswers: qna })); // Persist in context
      })
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  // Calculate score
  useEffect(() => {
    if (qnAnswers.length > 0) {
      const tempScore = qnAnswers.reduce(
        (acc, curr) => (curr.answer === curr.selected + 1 ? acc + 1 : acc),
        0
      );
      setScore(tempScore);
    }
  }, [qnAnswers]);

  const getResultImage = () => {
    if (score >= SUCCESS_THRESHOLD) return "Happy.webp";
    if (score < SAD_THRESHOLD) return "sad.gif";
    return "neutral.gif";
  };

  const submitScore = () => {
    createAPIEndpoint(ENDPOINTS.Participants)
      .put(context.participantId, {
        participantId: context.participantId,
        score: score,
        timeTaken: context.timeTaken
      })
      .then(res => {
        setAlert(true);
        setTimeout(() => setAlert(false), 4000);
      })
      .catch(err => console.log(err));
  };

  const ReviewScore = () => {
    navigate('/answer', { state: { qnAnswers } });
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: 200 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ position: "relative", minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
      {/* Alert */}
      <div className="alert-container">
        <Alert severity="success" variant="filled" sx={{ width: "60%", visibility: alert ? 'visible' : 'hidden' }}>
          Score Updated
        </Alert>
      </div>

      <Card className="card-glass" sx={{ display: "flex", gap: 2, alignItems: "center", flexDirection: { xs: "column", md: "row" } }}>
        <CardContent sx={{ flex: 1 }}>
          <Typography variant="h5" gutterBottom>Quiz Completed 🎉</Typography>
          <Typography variant="h6">Score: {score}/{qnAnswers.length}</Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>Time Taken: {getFormattedTime(context.timeTaken)} seconds</Typography>

          <Stack direction="row" spacing={2}>
            {score >= SUCCESS_THRESHOLD && <Typography color="success.main">Congratulations! 🎊</Typography>}
            {score < SAD_THRESHOLD && <Typography color="error.main">Better luck next time 😢</Typography>}
            {score >= SAD_THRESHOLD && score < SUCCESS_THRESHOLD && <Typography color="warning.main">Good attempt 👍</Typography>}
          </Stack>

          <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
            <Button variant="outlined" onClick={submitScore}>Submit Score</Button>
            <Button variant="outlined" onClick={() => { setContext({timeTaken: 0, selectedOptions: []}); navigate('/quiz'); }}>Retake Quiz</Button>
          </Stack>

          <Stack direction="row" spacing={2} sx={{ mt: 3, alignItems: "center", justifyContent:"center" }}>
            <Button variant="outlined" onClick={ReviewScore}>Review Score</Button>
          </Stack>
        </CardContent>

        <CardMedia
          component="img"
          image={`/gifs/${getResultImage()}`}
          alt="result"
          sx={{ width: 200, height: 200, borderRadius: 2, objectFit: "contain" }}
        />
      </Card>
    </Box>
  );
}
