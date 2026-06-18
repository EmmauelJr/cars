import 'react'
import { useEffect, useState } from 'react'
import { assets } from '../../assets/assets';
import Title from '../../components/owner/Title';
import { BiEdit } from 'react-icons/bi';

const ManageCars = () => {

  const [cars, setCars] = useState([]);
  const currency = import.meta.env.VITE_CURRENCY

  const fetchOwnerCars = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));

      if (!user?.id) {
        console.log('No user found');
        return;
      }

      const res = await fetch (
        `http://localhost:5000/api/cars/owner/${user.id}`
      );

      const data = await res.json();

      setCars(data);

    } catch (error) {
      console.log(error);
    }
  };

  const deleteCar = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/cars/${id}`,
        {
          method: 'DELETE'
        }
      );

      const data = await res.json();

      alert(data.message);

      fetchOwnerCars();

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchOwnerCars();
  },[])

  const editCar = async (car) => {
    try {
      const res = await
      fetch (`http://localhost:5000/api/cars/${car.id}`, {
        method: 'PUT',
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify ({
          ownerId: car.ownerId,
          brand: car.brand,
          model: car.model,
          year: car.year,
          pricePerDay: car.pricePerDay,
          category: car.category,
          transmission: car.transmission,
          fuel_type: car.fuel_type,
          seating_capacity: car.seating_capacity,
          location: car.location,
          description: car.description,
          image: car.image,
          isAvailable: car.isAvailable
        })
      });

      const data = await res.json();

      alert(data.message);

      fetchOwnerCars(); // refresh table 
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className='px-4 py-10 md:px-10 w-full'>
      
      <Title 
        title='Manage Cars' 
        subTitle='View all listed cars, update their details, or remove 
        them from booking platform.'
      />

      <div className='max-w-3xl w-full rounded-md overflow-hidden border 
      border-borderColor mt-6'>

        <table className='w-full border-collapse text-left text-sm 
        text-gray-600'>
          <thead className='text-gray-500'>
            <tr>
              <th className='p-3 font-medium'>
                Car
              </th>
              <th className='p-3 font-medium max-md:hidden'>
                Category
              </th>
              <th className='p-3 font-medium'>
                Price
              </th>
              <th className='p-3 font-medium max-md:hidden'>
                Status
              </th>
              <th className='p-3 font-medium'>
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {cars.map((car, index) => (
              <tr
                key={index}
                className='border-t border-borderColor'
              >
                <td className='p-3 flex items-center gap-3'>
                  <img 
                    src={car.image} 
                    alt="" 
                    className='h-12 w-12 aspect-square rounded-md 
                    object-cover'
                  />
                  <div className='max-md:hidden'>
                    <p className='font-medium'>
                      {car.brand} {car.model}
                    </p>
                    <p className='text-xs to-gray-500'>
                      {car.seating_capacity} ● {car.transmission}
                    </p>
                  </div>
                </td>

                <td className='p-3 max-md:hidden'>
                  {car.category}
                </td>
                <td className='p-3'>
                  {currency}{car.pricePerDay}/day
                </td>

                <td className='p-3 max-md:hidden'>
                  <span className={`px-3 py-1 rounded-full text-xs
                  ${car.isAvailable ? 'bg-green-100 text-green-500'
                  : 'bg-red-100 text-red-500'}`}>
                    {car.isAvailable ? 'Available' : 'Unavailable'}
                  </span>
                </td>

                <td className='flex items-center p-3'>
                  <BiEdit 
                    className='h-4 w-4 mr-2 cursor-pointer' 
                    onClick={() => editCar(car)}
                  />

                  <img 
                    src={car.isAvailable ? assets.eye_close_icon 
                    : assets.eye_icon} 
                    alt="" 
                    className='cursor-pointer'
                  />
                  
                  <img 
                    src={assets.delete_icon} 
                    alt="" 
                    className='cursor-pointer'
                    onClick={() => deleteCar(car.id)}
                  />
                 
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  )
}

export default ManageCars
