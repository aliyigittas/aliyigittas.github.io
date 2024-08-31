import React from 'react';
import logo from './logo.svg';

function App() {
  return (
    <div className="items-center w-screen h-screen justify-center flex">
      <div className='bg-red-900 w-screen h-screen flex items-center justify-center'>
        <img src={logo} className="App-logo" alt="logo" />
        <p>This website is in development</p>
      </div>
    </div>
  );
}

export default App;
