import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import AiAssistant from './pages/AiAssistant';
import './styles/globals.css';

const App: React.FC = () => {
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" element={<AiAssistant />} />
                {/* Add more routes here as needed */}
            </Routes>
        </Router>
    );
};

export default App;