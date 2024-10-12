import React from 'react';
import logo from './logo.svg';
import './App.css';

function App() {

  function handleClick() {
    alert('Clicked');
  }

  return (
    // <div className="App">
    //   <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.tsx</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header>
    // </div>
    <>
      <div className="gjs-row" id="iben"></div>
      <div className="gjs-row" id="i24u">
        <div className="gjs-cell" id="imx1">
          <div id="ilgl">Key:</div>
          <input type="text" id="i0mj" placeholder="key" />
          <button type="button" id="ilk7o" onClick={handleClick}>
            Get
          </button>
        </div>
        <div className="gjs-cell" id="igxm">
          <div id="i9liu">Value:</div>
          <input type="text" placeholder="value" id="isyb7" />
          <button type="button" id="ifdgp" onClick={handleClick}>
            Set
          </button>
        </div>
      </div>
      <div id="iru0s">
        Result:
        <br />
      </div>
      <div id="i0xhk">
        <br />
      </div>
    </>

  );
}


export default App;
