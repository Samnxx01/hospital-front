import React from 'react'
import Narvbar from '../../Narvbar/Narvbar'
import { io } from 'socket.io-client'
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup'
import Button from 'react-bootstrap/Button';
import { useNavigate } from 'react-router-dom';
import { blue } from '@mui/material/colors';
import img from '../../../public/img/clogo.jpg'
import './Sencond.css'

export default function HomeSecond() {

    const socket = io('http://10.10.3.117');
    socket.on('connect', () => {
      console.log('conectado')
  
    })
  
      const navigate = useNavigate();
  
      const enviarIntranet = () => {
        navigate('/Listar');
      };
      const enviarProcesos = () => {
        navigate('/Home-terciario');
      };
      const enviarGestionGerenciales = () => {
        navigate('/Home-cuarto');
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
                <Narvbar />
                    <h2 className='mainMenu'><label>MENU DE LA CARPETA INTRANET</label></h2>
                    <div className='contentCard' >

                        <a style={{textDecoration:'none'}} onClick={enviarIntranet}>

                        <Card variant="top" className='cardsencond1'>
                            <Card.Img className='cardImg' variant="top" src={img} />
                            <div className="custom-divider"></div>
                            <h1 class="bi bi-folder mt-3" ></h1>
                            <Card.Body>
                                <Card.Title className='cardTitleSecond'>CARPETA DE APOYO</Card.Title>
                            </Card.Body>
                           
                        </Card>
                        </a>
                        
                        <a style={{textDecoration:'none'}} onClick={enviarProcesos} >
                        <Card variant="top" className='cardsencond2'>
                            <Card.Img variant="top" className='cardImg2' src={img} />
                            <div className="custom-divider"></div>
                            <h1 class="bi bi-folder mt-3"></h1>
                            <Card.Body>
                                <Card.Title  className='cardTitleSecond2'>CARPETA DE PROCESOS MISIONALES</Card.Title>
                            </Card.Body>
                            <Card.Body>
                               
                            </Card.Body>
                        </Card>
                        </a>
                       
                       <a  style={{textDecoration:'none'}} onClick={enviarGestionGerenciales} >

                       <Card variant="top" className='cardsencond3'>
                       <Card.Img variant="top" className='cardImg3' src={img} />
                       <div className="custom-divider"></div>
                            <h1 class="bi bi-folder mt-3" ></h1>
                            <Card.Body>
                                <Card.Title  className='cardTitleSecond3'>CARPETA PROCESOS GERENCIALES</Card.Title>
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
