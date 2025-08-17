import React, { useState } from 'react';

function App() {
  const [userName, setUserName] = useState('');
  const [companyName, setCompanyName] = useState('');

  // Prompt for User Name
  const handleUserNamePrompt = () => {
    const input = prompt("Enter your name:");
    if (input) {
      setUserName(input);
    }
  };

  // Prompt for Company Name
  const handleCompanyNamePrompt = () => {
    const input = prompt("Enter your company name:");
    if (input) {
      setCompanyName(input);
    }
  };

  // Dynamic data
  const name = `Hello ${userName || 'World'}`;
  const obj = { name: `Hello ${userName || 'World'} Object` };

  const data = [userName || 'We', 'are', 'United'];

  const list = [
    { name: `Hello ${userName || 'World'} 1` },
    { name: `Hello ${userName || 'World'} 2` },
    { name: `Hello ${userName || 'World'} 3` }
  ];

  const complex = [
    { company: companyName || 'XYZ', jobs: ['Javascript', 'React'] },
    { company: companyName || 'ABC', jobs: ['AngularJs', 'Ionic'] }
  ];

  return (
    <div style={{ padding: "20px" }}>
      {/* Buttons for prompts */}
      <button onClick={handleUserNamePrompt} style={{ marginRight: '15px', padding: '10px 20px' }}>
        Enter Your Name
      </button>
      <button onClick={handleCompanyNamePrompt} style={{ padding: '10px 20px' }}>
        Enter Company Name
      </button>

      <h1>{name}</h1>
      <h2>{obj.name}</h2>

      <div>
        <h3>Data Array:</h3>
        {data.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </div>

      <div>
        <h3>List Array:</h3>
        {list.map((item, index) => (
          <p key={index}>{item.name}</p>
        ))}
      </div>

      <div>
        <h3>Company & Jobs Table:</h3>
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Company</th>
              <th>Jobs</th>
            </tr>
          </thead>
          <tbody>
            {complex.map((item, index) => (
              <tr key={index}>
                <td>{item.company}</td>
                <td>
                  {item.jobs.map((job, i) => (
                    <div key={i}>{job}</div>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
