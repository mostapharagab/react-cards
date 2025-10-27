import { useQuery } from '@tanstack/react-query';
import { useNavigate } from "react-router-dom";

type User = {
  id: number;
  name: string;
  emai:string;
};


const fetchData = async (): Promise<User[]> => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  return res.json();
};


const UsersList = () => {
  const navigate = useNavigate();
  const handleUserClick = (user: User)=>{
    navigate(`/users/${user.id}`);
  }
  const { data, status } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: fetchData,
  });

  return (

    <div className='w-2/3 mx-auto text-center bg-white rounded-lg my-8 p-8'>
      <h1 className='text-[#F6339A] text-xl font-semibold mb-2'>User List</h1>
      {status === "error" && <p>Error fetching data</p>}
      {status === "pending" && <p>Fetching data...</p>}
      {status === 'success' &&
        <div className='flex flex-wrap gap-3'>
          {data && data.map((user) => (
            <div key={user.id} onClick={()=>handleUserClick(user)} className=' cursor-pointer hover:bg-gray-100 hover:text-gray-600 transition px-4 py-2 rounded-lg border border-gray-500 text-gray-400'>
              {user.name}
            </div>
          ))}
        </div>
      }
    </div>
  )
}

export default UsersList;
