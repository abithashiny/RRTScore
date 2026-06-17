import  { useState, useEffect } from 'react';
import axios from 'axios';

const App = () => {
  const [patients, setPatients] = useState([]);
  const [selectedBlock, setSelectedBlock] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPatients = async () => {
      setLoading(true);
      try {
        const url = selectedBlock 
          ? `http://localhost:5000/api/patients?block=${selectedBlock}`
          : 'http://localhost:5000/api/patients';
          
        const response = await axios.get(url);
        setPatients(response.data);
      } catch (error) {
        console.error("Error fetching patient data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, [selectedBlock]);

  return (
    <div style={{ padding: '30px', fontFamily: 'system-ui, sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center' }}>🚨 RRT Prioritization Dashboard</h2>
      
      <div style={{ marginBottom: '25px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <label htmlFor="block-filter" style={{ marginRight: '12px', fontWeight: 'bold' }}>
          Filter by Hospital Block: 
        </label>
        <select 
          id="block-filter" 
          value={selectedBlock} 
          onChange={(e) => setSelectedBlock(e.target.value)}
          style={{ padding: '8px 16px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '14px' }}
        >
          <option value="">All Blocks (Full Hospital)</option>
          <option value="A">Block A</option>
          <option value="B">Block B</option>
          <option value="C">Block C</option>
        </select>
      </div>

      {loading ? (
        <p style={{ textAlign: 'center' }}>Loading dynamic prioritization list...</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          <thead>
            <tr style={{ backgroundColor: '#2c3e50', color: 'white', textAlign: 'left' }}>
              <th style={{ padding: '12px' }}>Priority Ranking</th>
              <th style={{ padding: '12px' }}>Patient ID</th>
              <th style={{ padding: '12px' }}>Patient Name</th>
              <th style={{ padding: '12px' }}>Block</th>
              <th style={{ padding: '12px' }}>Ward Number</th>
              <th style={{ padding: '12px' }}>RRT Score</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient, index) => {
              const isCritical = patient.rrtScore >= 10;
              return (
                <tr key={patient.patientId} style={{ 
                  borderBottom: '1px solid #ddd', 
                  backgroundColor: isCritical ? '#fff0f0' : 'white',
                  fontWeight: isCritical ? 'bold' : 'normal'
                }}>
                  <td style={{ padding: '12px' }}>
                    <span style={{ 
                      backgroundColor: isCritical ? '#e74c3c' : '#bdc3c7', 
                      color: 'white', 
                      padding: '4px 8px', 
                      borderRadius: '4px' 
                    }}>
                      #{index + 1}
                    </span>
                  </td>
                  <td style={{ padding: '12px' }}>{patient.patientId}</td>
                  <td style={{ padding: '12px' }}>{patient.patientName}</td>
                  <td style={{ padding: '12px' }}>{patient.block}</td>
                  <td style={{ padding: '12px' }}>{patient.wardNumber}</td>
                  <td style={{ padding: '12px', color: isCritical ? '#e74c3c' : 'black' }}>
                    {patient.rrtScore} {isCritical && '⚠️'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default App;