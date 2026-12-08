import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './components/login';
import Home from './components/home';
import SGPA from './components/sgpa';
import CGPA from './components/cgpa';

function App() {

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/home" element={<Home />} />
                <Route path="/sgpa-calculator" element={<SGPA />} />
                <Route path="/cgpa-calculator" element={<CGPA />} />
                <Route path="*" element={<h1>Page Not Found</h1>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;