
import React, { useState } from 'react';

function CityList({ countryId, state, addCity, deleteCity }) {
  const [newCity, setNewCity] = useState('');

  const handleAdd = () => {
    if (newCity.trim()) {
      addCity(countryId, state.id, newCity);
      setNewCity('');
    }
  };

  return (
    <div className="city-list">
      <div className="input-group">
        <input value={newCity} onChange={e => setNewCity(e.target.value)} placeholder="Add City" />
        <button onClick={handleAdd}>Add City</button>
      </div>
      
      {state.cities.map(city => (
        <div key={city.id} className="city-item">
          <span>{city.name}</span>
          <button onClick={() => deleteCity(countryId, state.id, city.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default CityList;