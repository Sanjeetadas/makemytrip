import React from 'react';
import Navbar from './components/Navbar';
import './pages/App.css'; 

function App() {
  return (
    <div className="App">
      <Navbar />

      {/* Main content area - line removed */}
      <main style={{ padding: '100px 20px', textAlign: 'center', backgroundColor: '#f2f2f2', minHeight: '80vh' }}>
        <h1 style={{ fontSize: '42px', color: '#4a4a4a', fontWeight: '900' }}>
          Search Flights, Hotels & More
        </h1>
      </main>
    </div>
  );
}

export default App;