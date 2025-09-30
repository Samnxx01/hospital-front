import React from 'react'
import Narvbar from '../../Narvbar/Narvbar'
import { io } from 'socket.io-client'
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup'
import Button from 'react-bootstrap/Button';
import { useNavigate } from 'react-router-dom';
import img from '../../../public/img/clogo.jpg'
import { blue } from '@mui/material/colors';
import './Home.css'



export default function Home() {

    

  const socket = io('http://10.10.3.117');
  socket.on('connect', () => {
    console.log('conectado')

  })

    const navigate = useNavigate();

    const enviarIntranet = () => {
      navigate('/Home-secundario');
    };

    const enviarBusqueda = () => {
      navigate('/Buscar');
    };
    const enviarRegistro = () => {
      navigate('/Registro');
    };
    
    
  return (
    <>
    <html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>HOME</title>
    </head>
       <body style={{background: 'linear-gradient(to bottom, #F5F086, #9A7503)'}} >
    <Narvbar/>
 
      <h2 className='mainMenu'  ><label>MENU DE LA INTRANET</label></h2>
      <div className='contentCard' > 
        
      <a onClick={enviarIntranet} >
      <Card  variant="top" className='card1' >
        <Card.Img className='cardImg' variant="top" src={img} />

        
            <Card.Body>
            <div className="custom-divider"></div>
              <Card.Title className='cardTitle ' >Modulo de Intranet</Card.Title>
            </Card.Body>
          
          </Card>
          </a>


       <a onClick={enviarBusqueda} style={{textDecoration:'none'}} >
       <Card className='card2'  variant="top" >
        <Card.Img className='cardImg2' variant="top" src={img} />
        <div className="custom-divider"></div>
            <Card.Body>
            
              <Card.Title className='cardTitle2' >Modulo de Busqueda</Card.Title>
              <Card.Title className='cardTitle2' > De Intranet</Card.Title>
            </Card.Body>
            <Card.Body>
            
            </Card.Body>
          </Card>
       </a>

       <a onClick={enviarRegistro } style={{textDecoration:'none'}} >
       <Card className='card2'  variant="top" >
        <Card.Img className='cardImg2' variant="top" src={img} />
        <div className="custom-divider"></div>
            <Card.Body>
            
              <Card.Title className='cardTitle2' >Modulo de Registro</Card.Title>
              <Card.Title className='cardTitle2' > De Usuarios</Card.Title>
            </Card.Body>
            <Card.Body>
            
            </Card.Body>
          </Card>
       </a>
         
        </div>
    </body>
    </html>
    </>
  )
}
