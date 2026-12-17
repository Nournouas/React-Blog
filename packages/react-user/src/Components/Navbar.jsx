import { NavLink, useNavigate } from "react-router";
import { svgPlus } from "../assets/styles";
import { useEffect, useState } from "react";
import { getAuthorDetails, getUserDetails, getAdminStatus} from "../Utility/API";

export function Navbar() {
  const [currentAuthor, setCurrentAuthor] = useState(undefined);
  const [adminStatus, setAdminStatus] = useState(undefined);
  const [error, setError] = useState(undefined);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const handleAdminSwitch = (admin) => {
    if (admin) {
      window.location.assign('http://localhost:5174/');
    }else{
      alert("No authorisation")
    }
  }


  useEffect(() => {
    async function getDetails() {
      try{
        const details = await getUserDetails()
        const adminStatus = await getAdminStatus(details.id)
        if (details === "LOGIN"){
          navigate("/login")
        }else{
          setCurrentAuthor(details);
          setAdminStatus(adminStatus.admin)
        }
      }catch(e){
        console.log("error " + e)
        setError(e)
      }finally{
        setLoading(false);
      }
    }
    getDetails();
  }, []);

  if (loading != true && error === undefined){
    return (
      <div className="flex row place-content-between w-full p-2 sm:p-8 sm:px-10 xl:px-60 lg:px-40 bg-secondary text-black font-medium">
          <div className="flex row gap-4 sm:gap-4">
              <NavLink to="/home" className="flex items-center text-xs md:text-lg h-full sm:px-6">Home</NavLink>
              <NavLink to="/profile" className="flex items-center text-xs md:text-lg h-full sm:px-6">My Profile</NavLink>
              <NavLink to="/new-post" className="flex items-center text-xs md:text-lg h-full sm:px-6">{svgPlus} Create Post</NavLink>
          </div>
          <div className="flex col">
              <NavLink to="/logout" className="flex items-center h-full text-xs md:text-lg sm:px-6">logout</NavLink>
              { adminStatus == true && <button onClick={() => handleAdminSwitch(adminStatus)} className="flex items-center h-full px-6 hover:cursor-pointer">Admin Panel</button> }
          </div>
      </div>
    );
  }else if (loading != true && error){
    return (
      <div className="flex row place-content-between w-full p-8 px-10 xl:px-60 lg:px-40 bg-secondary text-black font-medium">
          <div className="flex row gap-4">
              <NavLink to="/home" className="flex items-center h-full px-6">Home</NavLink>
              <NavLink to="/profile" className="flex items-center h-full px-6">My Profile</NavLink>
              <NavLink to="/new-post" className="flex items-center h-full px-6">{svgPlus} Create Post</NavLink>
          </div>
          <div className="flex col">
              <NavLink to="/logout" className="flex items-center h-full px-6">logout</NavLink>
              { adminStatus == true && <button onClick={() => handleAdminSwitch(adminStatus)} className="flex items-center h-full px-6 hover:cursor-pointer">Admin Panel</button> }
          </div>
      </div>
    );
  }
  else{
     return(
      <h3 className='text-red-700'>Error While Deleting...</h3>
    )
  }

}