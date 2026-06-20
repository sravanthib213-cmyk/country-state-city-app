
import React, { useState } from 'react';
import CityList from './CityList';

function StateList({ country, addState, editState, deleteState, addCity, deleteCity }) {
  const [newState, setNewState] = useState('');
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');

  const handleAdd = () => {
    if (newState.trim()) {
      addState(country.id, newState);
      setNewState('');
    }
  };

  const handleEdit = (state) => {
    setEditId(state.id);
    setEditName(state.name);
  };

  const handleSave = (id) => {
    if (editName.trim()) {
      editState(country.id, id, editName);
      setEditId(null);
    }
  };

  return (
    <div className="state-list">
      <div className="input-group">
        <input value={newState} onChange={e => setNewState(e.target.value)} placeholder="Add State" />
        <button onClick={handleAdd}>Add State</button>
      </div>
      
      {country.states.map(state => (
        <div key={state.id} className="state-item">
          {editId === state.id ? (
            <>
              <input value={editName} onChange={e => setEditName(e.target.value)} />
              <button onClick={() => handleSave(state.id)}>Save</button>
            </>
          ) : (
            <>
              <h3>{state.name}</h3>
              <button onClick={() => handleEdit(state)}>Edit</button>
              <button onClick={() => deleteState(country.id, state.id)}>Delete</button>
            </>
          )}
          <CityList countryId={country.id} state={state} addCity={addCity} deleteCity={deleteCity} />
        </div>
      ))}
    </div>
  );
}

export default StateList;