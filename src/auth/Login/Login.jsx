import React, { useContext, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Link, useNavigate } from 'react-router-dom'
import './Login.css';
import userContext from '../hooks/UseContext';
import logo from '../../../public/img/LogoSinFondo.jpg'
import img from '../../../public/img/FondoMalvinas.jpg'
import Swal from 'sweetalert2'


export default function Login() {

  const { addUser } = useContext(userContext)



  const navigate = useNavigate();


  const [formData, setFormData] = useState({
    nickname: '',
    password: '',
  });


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    //osea que estos datos van para el hook
    try {

      const response = await fetch('http://localhost:8080/api/auth/login/usuario', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'metasploit': ''
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {


        const data = await response.json();
        addUser(data)
        localStorage.setItem('user', JSON.stringify(data));
        Swal.fire({
          position: "top",
          width: 400,
          heigth: 200,
          icon: "success",
          title: "Se inicio sesion",
          showConfirmButton: false,
          timer: 1500
        });
        navigate('/'); // Redirigir a la página de inicio de sesión
      } else {
        console.error('datos incorrectos');
        
        Swal.fire({
          title: 'Incorrecto',
          text: 'Usuario o Contraseña incorrecto',
          icon: 'error',
          confirmButtonText: 'ok'
        })
      }
    } catch (error) {
      console.error('Error en la solicitud:', error);
    }
  };


  return (
    <>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Login</title>
        </head>
        
        <body style={{  backgroundImage:`url(${img}`}}>
          <div className='cardTitleIntranet'>
            <img src={logo}  alt="" />
            <div className='TitleIntranet'>
            <h1 >HOSPITAL LAS MALVINAS</h1>
            <h2 >INTRANET</h2>
            </div>
            <img src={logo}  alt="" />
          </div>
       
          <Container className="d-flex justify-content-center align-items-center" > {/* Utiliza clases de Bootstrap para centrar vertical y horizontalmente */}
            <Row style={{display:'flex', justifyContent:'center'}} >
                <Form  className="login-form" > {/* Agrega una clase para aplicar estilos personalizados */}
                  <Form.Text className="text"  style={{fontSize:'18px', fontWeight:'bolder'}} >Ingrese su credenciales</Form.Text>
                 <hr />
                  <Form.Group >
                    <Form.Label className='mt-2 ' >Usuario</Form.Label>
                    <Form.Control
                      type="text"
                      id="nickname"
                      name="nickname"
                      autoComplete="nickname"
                      value={formData.nickname}
                      onChange={handleInputChange}
                      required
                      placeholder="usuario"
                    />
                  </Form.Group>


                  <Form.Group className="mb-3 mt-3">
                    <Form.Label>Contraseña</Form.Label>
                    <Form.Control
                      type="password"
                      id="password"
                      name="password"
                      autoComplete="current-password"
                      value={formData.password}
                      onChange={handleInputChange}
                      required
                      placeholder="Contraseña"
                    />
                  </Form.Group>
              

                  <Button className='ButtonLogin'  style={{ fontSize:'15px'}} type="submit" onClick={handleSubmit}>
                    Ingresar
                  </Button>

                  <Form.Group className="mb-4 SectionLinkRegister"  controlId="formBasicCheckbox">
                  </Form.Group>
                </Form>
            </Row>
          </Container>

        </body>
      </html>
    </>
  );
}

