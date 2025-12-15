import React, { useEffect, useState } from 'react'
import './User.css'
import api from '../../api/axios'
import { toast } from 'react-toastify';

import { useNavigate } from 'react-router-dom';

function User() {
    const [data,setData]=useState([]);
    const [isLoading,setIsLoading]=useState(false);
    const navigate = useNavigate();

    useEffect(()=>{

        const fetchUser=async()=>{

        try {
            setIsLoading(true);
            const res = await api.get('/users');
            setData(res.data);
        } catch (error) {
            if (error.response && error.response.status === 401) {
                localStorage.removeItem('token');
                toast.error('Session expired. Please log in again.');
                navigate('/login');
            } else {
                toast.error(error?.response?.data?.message || 'Failed to fetch users');
            }
        } finally {
            setIsLoading(false);
        }

        }
        fetchUser();
        console.log(data);
    },[])
  return (
    <div className="user-container">

    <h1>Users List</h1>
     <div className="card-container">
    {isLoading && <div>Loading...</div>}
    {data.map((user)=>(

        <div className="profile-card" key={user.id} >
            <div className="profile-image">
                {user?.image && (
                    <img src={`data:image/jpeg;base64,${user.image}`} alt={user.name} style={{width:50,height:50,border:"1px solid black",borderRadius:50}} />
                )}
            </div>
            <div className="profile-details">
                <h4>{user?.name??"-"}</h4>
                <p>{user?.email??"-"}</p>


                </div>


            </div>
    ))}

      </div>

    
     </div>
  )
}

export default User