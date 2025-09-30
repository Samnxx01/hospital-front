import React, { useContext } from 'react'
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/esm/Button';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { NavLink } from 'react-router-dom';
import userContext from '../auth/hooks/UseContext';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';
import logo from './../../public/img/LogoSinFondo.jpg'




function Narvbar() {
  const {cerrarSesion} = useContext(userContext)
   const navigate = useNavigate();
    
      const enviarMenu = () => {
      navigate('/');
    };

  return (
    <>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"></link>
    <Navbar  expand="lg-expand" className=" mainNavbar">
    
        <div className='LogoAndNamenavbar'>
          
          <a className='linknavbar' href="/">
          <img className='imgNavbar' src={logo} alt="hola muy buenas" />
          <i class="bi bi-arrow-left " style={{color:'black', fontSize:'20px', marginRight:'10px'}}></i>
          <Navbar.Brand className='textNavbar' >INTRANET-HOSPITAL</Navbar.Brand>
          </a>
    
        </div>
        
        
            <Button   className='buttonNabvar'  onClick={() =>{
              enviarMenu()
              cerrarSesion()
            }}>Cerrar sesion</Button>
     
    </Navbar>
    </>
  )
}

export default Narvbar
