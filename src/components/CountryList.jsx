
import React, { useState } from 'react';
import StateList from './StateList';

function CountryList({ countries, addCountry, editCountry, deleteCountry, addState, editState, deleteState, addCity, deleteCity }) {
  const [newCountry, setNewCountry] = useState('');
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');

  const handleAdd = () => {
    if (newCountry.trim()) {
      addCountry(newCountry);
      setNewCountry('');
    }
  };

  const handleEdit = (country) => {
    setEditId(country.id);
    setEditName(country.name);
  };

  const handleSave = (id) => {
    if (editName.trim()) {
      editCountry(id, editName);
      setEditId(null);
    }
  };

  return (
    <div>
      <div className="input-group">
        <input value={newCountry} onChange={e => setNewCountry(e.target.value)} placeholder="Add Country" />
        <button onClick={handleAdd}>Add Country</button>
      </div>
      
      {countries.map(country => (
        <div key={country.id} className="country-item">
          {editId === country.id ? (
            <>
              <input value={editName} onChange={e => setEditName(e.target.value)} />
              <button onClick={() => handleSave(country.id)}>Save</button>
            </>
          ) : (
            <>
              <h2>{country.name}</h2>
              <button onClick={() => handleEdit(country)}>Edit</button>
              <button onClick={() => deleteCountry(country.id)}>Delete</button>
            </>
          )}
          <StateList country={country} addState={addState} editState={editState} deleteState={deleteState} addCity={addCity} deleteCity={deleteCity} />
        </div>
      ))}
    </div>
  );
}

export default CountryList;