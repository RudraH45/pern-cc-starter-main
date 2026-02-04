import React from 'react';
import { useEffect } from 'react';
import Cars from './components/Cars';

const App = () => {
  const [cars, setCars] = React.useState([]);

    useEffect(() => {
        fetch("/api/v1/cars")
        .then(res => res.json())
        .then(data => setCars(data))
        .catch(err => console.error("Error fetching cars:", err));
    }, []);

    console.log(cars);
  return (
    <div>
      <h1>This is the Car API App</h1>
      <ul>
      {cars.map(car => (
        <Cars key={car.id} car={car}/>
      ))}
        </ul>
    </div>
  )
}

export default App;