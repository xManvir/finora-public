import React, {useState} from 'react';

const App: React.FC = () => {
  const [key, setKey] = useState<string>('');
  const [value, setValue] = useState<string>('');
  const [userId, setUserId] = useState<string>(''); // Add state for userId
  const [result, setResult] = useState<string | null>(null);

  const handleSetClick = async () => {
    if (!key || !value || !userId) {
      alert('Please enter key, value, and user ID');
      return;
    }
    const response = await fetch(`http://localhost:8080/api/${key}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ value: value, userId: userId }), // Pass userId in the request body
    });
    if (response.ok) {
      setResult("Data saved");
    }
  };

return (
    <>
      <div>
        <input
          type="text"
          placeholder="key"
          value={key}
          onChange={(e) => setKey(e.target.value)}
        />
        <input
          type="text"
          placeholder="value"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <input
          type="text"
          placeholder="userId" // Add input for userId
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
        <button onClick={handleSetClick}>
          Set Data
        </button>
      </div>
      <div>
        Result: {result}
      </div>
    </>
  );
};


export default App;
