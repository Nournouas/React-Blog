import { useState } from 'react'
import { CTA, CTA_Secondary } from '../assets/styles'
import { Link, useNavigate } from "react-router";
import Header from '../Components/Header'
import { logInGuestPost } from '../Utility/API';

export default function LoginGuest() {
    const [errors, setErrors] = useState([]);
    const navigate = useNavigate();

    const handleFormSubmit = async () => {
      try{
        const logIn = await logInGuestPost();
        localStorage.setItem('token', logIn)
        return navigate("/home")
      }catch (e){
        setErrors(e);
      } 
    }
    handleFormSubmit();

}
