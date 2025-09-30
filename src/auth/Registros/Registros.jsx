import React, { useEffect, useState, useContext } from 'react'
//import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import Modal from 'react-bootstrap/Modal';
import { useNavigate } from 'react-router-dom';
import img from '../../../public/img/FondoMalvinas.jpg'
import Table from 'react-bootstrap/Table';
import './Registro.css'
import userContext from '../hooks/UseContext';


export default function Registros() {

  const { user } = useContext(userContext)
  const [show, setShow] = useState(false);

  const [registross, setRegistross] = useState([])
  console.log(registross + 'esto es prueba')

  const [idModi, setIdModi] = useState('');
  const [idEliminar, setIdEliminar] = useState('');





  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);


  const handleCloseModi = () => setModi(false);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nickname: '',
    password: '',
    rol: '',
    estado: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  //boton de eliminar
  const [showEliminar, setEliminar] = useState(false);
  const handleCerrar = () => setEliminar(false);
  const handleShowEli = () => setEliminar(true);

  //const [idEliminar, setIdEliminar] = useState('');

  const handleDeleteRegistro = (id) => {
    setEliminar(true);
    setIdEliminar(id)
  }

  const [seleccionaModificacion, setSeleccionModificacion] = useState({})
  const [showModi, setModi] = useState(false);

  const handleModificarRegistro = (id) => {
    console.log('ID recibido para modificar:', id); // Verifica el ID recibido
    const seleccionaModificacion = registross.find(regis => regis._id === id);
    setSeleccionModificacion(seleccionaModificacion);
    setFormData(seleccionaModificacion);
    setModi(true);
    setIdModi(id);
  };
  


  const fetchRegistro = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/registro/listarRegistro', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'metasploit': `Bearer ${user.token}`,
        },
      });

      const data = await response.json();

      // Ensure data has the expected structure and property
      if (data && data.registr) {
        setRegistross(data.registr);
      } else {
        console.error('la api no responde.');
        // Handle the case where the API data is missing or has an unexpected structure
      }
    } catch (error) {
      console.error('Error fetching registro:', error);
    }
  };

  useEffect(() => {
    fetchRegistro();
  }, []);


  const handleSubmit = async (e) => {
    e.preventDefault();


    const rolesPermitidos = ['ADMINISTRADOR', 'SUPERADMINISTRADOR'];

    if (!user || !rolesPermitidos.includes(user.verificar.rol)) {
      alert('No tienes permiso para realizar esta acción');
      return;
    }


    try {

      const response = await fetch('http://localhost:8080/api/guardarRegistro', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('¡Registro exitoso!');
        navigate('/'); // Redirigir a la página de inicio de sesión
      } else {
        console.error('datos incorrectos');
        alert('Error en el registro');
      }
    } catch (error) {
      console.error('Error en la solicitud:', error);
    }
  };

  const handleSubmitModificar = async (e, id) => {
    e.preventDefault();

    const rolesPermitidos = ['ADMINISTRADOR', 'SUPERADMINISTRADOR'];

    if (!user || !rolesPermitidos.includes(user.verificar.rol)) {
      alert('No tienes permiso para realizar esta acción');
      return;
    }


    try {
      const response = await fetch(`http://localhost:8080/api/modificar/${id}`, {
        method: 'PUT',
        headers: {
          'metasploit': `Bearer ${user.token}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('¡Modificación exitosa!');
        fetchRegistro(); // Refresca la lista de registros
      } else {
        console.error('Datos incorrectos');
        alert('Error en la modificación');
      }
    } catch (error) {
      console.error('Error en la solicitud:', error);
    }
  };

  const enviarMenu = () => {
    navigate('/');
  };
  

  const handleDeleteUsuario = (id) => {
    setEliminar(true);
    setIdEliminar(id)
  }


  const handleEliminarClick = async (id) => {

    const nickcnams = registross.find(computer => computer.iud === id);
    const numeroSerie = nickcnams.nickname;
    try {

      // Enviar la solicitud DELETE a la API sisa
      const response = await fetch(`http://localhost:8080/api/eliminar/${id}`, {
        method: 'DELETE',
        headers: {
          'metasploit': `Bearer ${user.token}`,
        },
        
      });

      // Manejar la respuesta
      if (response.status === 200) {
        // Eliminación exitosa
        alert(`El usuario "${numeroSerie}" eliminada con éxito.`);
        console.log('Buscar clicked (or keyboard key pressed)');
      } else {
        // Error al eliminar
        const data = await response.json();
        const mensajeError = data.msg || 'Error al eliminar la impresora.';
        alert(mensajeError);
      }
    } catch (error) {
      // Error inesperado
      console.error('Error al eliminar la impresora:', error.message);
      alert('Ha ocurrido un error inesperado. Inténtalo de nuevo más tarde.');
    }
  };


  return (
    <>

      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Registros</title>
        </head>
        <body className='bodyregister' style={{ backgroundImage: `url(${img})` }}>


          <Container className="ContainerRegister"> {/* Utiliza clases de Bootstrap para centrar vertical y horizontalmente */}
            <Row className='cardRegister'  >
              <Col >

                <Form className="login-form"> {/* Agrega una clase para aplicar estilos personalizados */}
                  <Form.Text className="text  "><h3 className='TextRegister'>Registrarse</h3></Form.Text>
                  <hr />
                  <Form.Group className="mb-4" >

                    <Form.Label className='mt-3'>Nombre</Form.Label>
                    <Form.Control
                      type="text"
                      id="nickname"
                      name="nickname"
                      value={formData.nickname}
                      onChange={handleInputChange}
                      required
                      placeholder="Nombre del tecnico"

                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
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
                  <Form.Group className="mb-4">
                    <Form.Label>Rol</Form.Label>
                    <Form.Select
                      name="rol"
                      value={formData.rol}
                      onChange={handleInputChange}>
                      <option>Seleccione rol</option>
                      <option value="ADMINISTRADOR">Administrador</option>
                      <option value="USUARIO">Usuario</option>
                    </Form.Select>
                  </Form.Group>
                  <Button variant="primary" className='ButtonRegister' type="submit" onClick={handleSubmit} >
                    Ingresar
                  </Button>
                  <div style={{ display: 'block', marginTop: '20px' }}>
                    <a style={{ color: '#F2B705', fontSize: '25px' }} href="/">Home</a>
                  </div>

                </Form>
              </Col>

            </Row>


          </Container>
          <Container style={{ display: 'flex', justifyContent: 'center', marginTop: '10px' }}>
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Rol</th>
                  <th>Tiempo Sesion</th>
                  <th>Botones</th>
                  <th>Botones</th>
                </tr>
              </thead>
              <tbody>
                {registross.map((regis) => (
                  <tr key={regis.iud}>
                    <td>{regis.nickname}</td>
                    <td>{regis.rol}</td>
                    <td>{regis.tiempoSesion}</td>
                    <td>
                      <Button variant="danger" onClick={() => handleDeleteUsuario(regis.id)}>
                        Eliminar
                      </Button>
                    </td>
                    <td>
                      <Button variant="info" onClick={() => handleModificarRegistro(regis.id)}>
                        Modificar
                      </Button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </Table>
            <Modal show={showEliminar} onHide={handleCerrar}>
              <Modal.Header>
                <Modal.Title>¿Quiere eliminar impresora?</Modal.Title>
              </Modal.Header>
              <Modal.Body>¿Estas seguro de eliminar?</Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onClick={handleCerrar}>
                  Close
                </Button>
                <Button variant="danger" onClick={() => {
                  handleEliminarClick(idEliminar)
                }}>
                  Eliminar
                </Button>
              </Modal.Footer>
            </Modal>
            <Modal show={showModi} onHide={handleClose}>
              <Modal.Header closeButton>
                <Modal.Title>Modificar Registro</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <Form>
                  <Form.Group >
                    <th>Nickname</th>
                    <Form.Control type="text" placeholder="Usuario"
                      id="nickname"
                      name="nickname"
                      autoComplete="nickname"
                      value={formData.nickname}
                      onChange={handleInputChange}
                      required />
                  </Form.Group>

                  <Form.Group >
                   <th>Contraseña</th>
                    <Form.Control type="password" placeholder="Contraseña"
                      id="password"
                      name="password"
                      autoComplete="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      required />
                  </Form.Group>
                  <Form.Group className="mb-3">
                  <th>Rol</th>
                  <Form.Select aria-label="rol" name="rol" value={formData.rol} onChange={handleInputChange}>
                    <option value="">Seleccione el rol</option>
                    <option value="USUARIO">Usuario</option>
                    <option value="ADMINISTRADOR">Administrador</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <th>Estado</th>
                  <Form.Select aria-label="estado" name="estado" value={formData.estado} onChange={handleInputChange}>
                    <option value="">Seleccione el rol</option>
                    <option value="USUARIO">Usuario</option>
                    <option value="ADMINISTRADOR">Administrador</option>
                  </Form.Select>
                </Form.Group>
                </Form>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="success" onClick={(e) => { handleSubmitModificar(e, idModi) }}>
                  Modificado
                </Button>
                <Button variant="secondary" onClick={handleCloseModi}>
                  Cerrar
                </Button>
              </Modal.Footer>
            </Modal>
          </Container>


        </body>
      </html>
    </>
  )
}

