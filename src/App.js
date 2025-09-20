import Quiz from './components/Quiz';
import Result from './components/Result';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Login from './components/Login';
import { ContextProvider } from './hooks/useStateContext';
import Layout from './components/Layout';
import Answer from './components/Answer';

function App() {
  return (
    <ContextProvider>   {/* ✅ wrap everything here */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/" element={<Layout />} >
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/result" element={<Result />} />
           <Route path="/answer" element={<Answer />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ContextProvider>
  );
}

export default App;
