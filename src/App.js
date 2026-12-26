
import './App.css';

import { Routes, Route } from 'react-router-dom';

import Navbar from './shared/header';
import Login from './shared/login';
import CreateAccount from './shared/createAccount';
import Home from './home';
import Price from './price';
import Section from './section';
import Contactus from './contactus';

function App() {
  return (
    <div className="App">

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<CreateAccount />} />
        <Route path="/price" element={<Price />} />
        <Route path="/section" element={<Section />} />
        <Route path="/contactUs" element={<Contactus />} />
      </Routes>

    </div>
  );
}

export default App;
