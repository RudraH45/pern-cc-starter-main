import React from 'react';
import { useEffect } from 'react';
import Cars from './components/Cars';
import DeleteCar from './components/Delete';

const App = () => {
  const [cars, setCars] = React.useState([]);

    const deleteCar = async (id) =>  {
      try {
        const response = await fetch(`/api/v1/cars/${id}`, {
          method: 'DELETE',
        });

        if(!response.ok) {
          throw new Error ('Failed to delete car');
        }
        // const deletedCar = await response.json();   since we deleting this we dont need to use the deleted car info
        console.log(response)
        setCars(prevState => prevState.filter(car => car.id !== id));
      } catch (error) {
        console.error('Error deleting car:', error);
      }
    }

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
        <li key={car.id}>
        <Cars {...car} />
        <DeleteCar onClick={() => deleteCar(car.id)} />
        </li>
      ))}
  
       </ul>
    </div>
  )
}

export default App;