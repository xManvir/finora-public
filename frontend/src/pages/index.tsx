import * as React from "react"
import type { HeadFC, PageProps } from "gatsby"

const IndexPage: React.FC<PageProps> = () => {

  const [key, setKey] = React.useState('');
  const [value, setValue] = React.useState('');
  const [result, setResult] = React.useState<string | null>(null);

  const handleGetClick = async () => {
    if (!key) {
      alert('Please enter a key');
      return;
    }
    const response = await fetch(`http://localhost:8080/api/${key}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (response.ok) {
      const data = await response.json();
      console.log(data.value)
      setResult(data.value);
    }
  };

  const handleSetClick = async () => {
    if (!key || !value) {
      alert('Please enter both key and value');
      return;
    }
    const response = await fetch(`http://localhost:8080/api/${key}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ value: value }),
    });
    if (response.ok) {
      setResult("yes")
    }
  };




  return (
    <main>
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
    </main>
  )
}


export default IndexPage

export const Head: HeadFC = () => <title>Home Page</title>
