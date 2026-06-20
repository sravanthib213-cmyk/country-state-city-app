
import React, { useState } from 'react';
import CountryList from './components/CountryList';
import './index.css';

function App() {
  const [countries, setCountries] = useState([
    {
      id: 1,
      name: "India",
      states: [
        {
          id: 1,
          name: "Karnataka",
          cities: [
            { id: 1, name: "Bangalore" },
            { id: 2, name: "Mysore" }
          ]
        }
      ]
    }
  ]);

  const generateId = () => Date.now() + Math.random();

  const addCountry = (name) => {
    setCountries([...countries, { id: generateId(), name, states: [] }]);
  };

  const editCountry = (countryId, newName) => {
    setCountries(countries.map(c => c.id === countryId ? { ...c, name: newName } : c));
  };

  const deleteCountry = (countryId) => {
    setCountries(countries.filter(c => c.id !== countryId));
  };

  const addState = (countryId, stateName) => {
    setCountries(countries.map(c => 
      c.id === countryId 
        ? { ...c, states: [...c.states, { id: generateId(), name: stateName, cities: [] }] }
        : c
    ));
  };

  const editState = (countryId, stateId, newName) => {
    setCountries(countries.map(c => 
      c.id === countryId 
        ? { ...c, states: c.states.map(s => s.id === stateId ? { ...s, name: newName } : s)}
        : c
    ));
  };

  const deleteState = (countryId, stateId) => {
    setCountries(countries.map(c => 
      c.id === countryId 
        ? { ...c, states: c.states.filter(s => s.id !== stateId) }
        : c
    ));
  };

  const addCity = (countryId, stateId, cityName) => {
    setCountries(countries.map(c => 
      c.id === countryId 
        ? { ...c, states: c.states.map(s =>
            s.id === stateId 
              ? { ...s, cities: [...s.cities, { id: generateId(), name: cityName }] }
              : s
          )}
        : c
    ));
  };

  const deleteCity = (countryId, stateId, cityId) => {
    setCountries(countries.map(c => 
      c.id === countryId 
        ? { ...c, states: c.states.map(s =>
            s.id === stateId 
              ? { ...s, cities: s.cities.filter(ct => ct.id !== cityId) }
              : s
          )}
        : c
    ));
  };

  return (
    <div className="app">
      <h1>Country, State & City Management</h1>
      <CountryList 
        countries={countries}
        addCountry={addCountry}
        editCountry={editCountry}
        deleteCountry={deleteCountry}
        addState={addState}
        editState={editState}
        deleteState={deleteState}
        addCity={addCity}
        deleteCity={deleteCity}
      />
    </div>
  );
}

export default App;