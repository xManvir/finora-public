import React, {useState} from 'react';
import logo from './logo.svg';
import './App.css';

function App() {
    const [key, setKey] = useState('');
    const [value, setValue] = useState('');
    const [result, setResult] = useState<string | null>(null);

  const handleGetClick = async () => {
    if (!key) {
      alert('Please enter a key');
      return;
    }

    try {
        const response = await fetch(`http://localhost:8080/api/keyvalue/${key}`, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ value: value }),
          });
        if (response.ok) {
          const data = await response.json();
          setResult(data.value);
        } else {
          setResult('Error: Key not found' + response.json());
        }
      } catch (error) {
        console.error('Error fetching value:', error);
        setResult('Error fetching value');
      }
  };

  const handleSetClick = async () => {
    if (!key || !value) {
      alert('Please enter both key and value');
      return;
    }
    try {
      const response = await fetch(`http://localhost:8080/api/${key}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ value: value }),
      });

      if (response.ok) {
        const data = await response.json();
        setResult(`Key-Value pair saved: ${data.key} - ${data.value}`);
      } else {
        setResult(`Error saving value: ${response.status}`);
      }
    } catch (error) {
      console.error('Error saving value:', error);
      setResult('Error saving value');
    }
  };

return (
  <>
    <div className="gjs-row" id="iben"></div>
    <div className="gjs-row" id="i24u">
      <div className="gjs-cell" id="imx1">
        <div id="ilgl">Key:</div>
        <input
          type="text"
          id="i0mj"
          placeholder="key"
          value={key}
          onChange={(e) => setKey(e.target.value)}
        />
        <button type="button" id="ilk7o" onClick={handleGetClick}>
          Get
        </button>
      </div>
      <div className="gjs-cell" id="igxm">
        <div id="i9liu">Value:</div>
        <input
          type="text"
          placeholder="value"
          id="isyb7"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button type="button" id="ifdgp" onClick={handleSetClick}>
          Set
        </button>
      </div>
    </div>
    <div id="iru0s">
      Result:
      <br />
      {result && <div>{result}</div>}
    </div>
    <div id="i0xhk">
      <br />
    </div>
  </>
);
}


export default App;
