import './App.css';
import Education from './Pages/Education/Education';
import Home from './Pages/Home/Home';
import Footer from './Components/Footer';
import Resume from './Pages/Resume/Resume';
import Certificate from './Pages/Certificates/Certificate';
import './Components/NavBar';
import NavBar from './Components/NavBar';
import { useState } from 'react';
import { Routes , Route } from 'react-router';

function App() {

  const [mode , setMode] = useState('dark');
  const [text , setText] = useState('light');

  let toggel = (() => {
    if(mode === 'dark'){
      setMode('light');
      setText('dark');
    }
    else{
      setMode('dark');
      setText('light');
    }
    
  })

  return (
    <>
        <NavBar Mode = {mode} text = {text} toggel = {toggel} ></NavBar>
    <Routes>
      {/* <Route path='/' index element={<Home Mode = {mode} text = {text} ></Home>}> */}
      <Route index element={<Home Mode = {mode} text = {text} ></Home>}>
      </Route>
      <Route path='/Education' element={<Education Mode ={mode} text = {text}></Education>}>

      </Route>
      <Route path='/Resume' element={<Resume Mode={mode} text={text} />}>
      </Route>
      <Route path='/Certificates' element={<Certificate Mode={mode} text={text} />}>
      </Route>
      {/* <Home Mode = {mode} text = {text} ></Home> */}
    {/* <Education Mode ={mode} text = {text}></Education> */}
    </Routes>
    <Footer Mode={mode} text={text} />
    </>
  );
}

export default App;
