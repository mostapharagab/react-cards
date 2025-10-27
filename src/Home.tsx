import { AuthContext } from './App'
import { useContext } from "react";

import { Navigate } from 'react-router-dom'
import UsersList from './UsersList';
import NoteManager from './NoteManager';
import UserSummary from './UserSummary';
import WeatherCard from './WeatherCard';
const Home = () => {
  const {logedIn} = useContext(AuthContext)
  if (!logedIn) return <Navigate to="/login" replace />;

  return (
    <div className='flex justify-center items-center flex-col'>
        <UsersList />
        <NoteManager />
        <UserSummary />
        <WeatherCard />

    </div>
  )
}

export default Home