import './App.css';
import Education from './Pages/Education/Education';
import Home from './Pages/Home/Home';
import Footer from './Components/Footer';
import Resume from './Pages/Resume/Resume';
import Certificate from './Pages/Certificates/Certificate';
import Projects from './Pages/Projects/Projects';
import { PageLoader } from './Components/Loading';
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
      <Route index element={
        <PageLoader message="Loading home" Mode={mode}>
          <Home Mode={mode} text={text} />
        </PageLoader>
      }>
      </Route>
      <Route path='/Education' element={
        <PageLoader message="Loading education" Mode={mode}>
          <Education Mode={mode} text={text} />
        </PageLoader>
      }>

      </Route>
      <Route path='/Resume' element={
        <PageLoader message="Loading resume" Mode={mode}>
          <Resume Mode={mode} text={text} />
        </PageLoader>
      }>
      </Route>
      <Route path='/Certificates' element={
        <PageLoader message="Loading certificates" Mode={mode}>
          <Certificate Mode={mode} text={text} />
        </PageLoader>
      }>
      </Route>
      <Route path='/Projects' element={
        <PageLoader message="Loading projects" Mode={mode}>
          <Projects Mode={mode} text={text} />
        </PageLoader>
      }>
      </Route>
      {/* <Home Mode = {mode} text = {text} ></Home> */}
    {/* <Education Mode ={mode} text = {text}></Education> */}
    </Routes>
    <Footer Mode={mode} text={text} />
    </>
  );
}

export default App;
