import { useEffect, useState, useContext } from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
//import Button from '@mui/material/Button';
import Button from 'react-bootstrap/Button';
import Typography from '@mui/material/Typography';
import Table from 'react-bootstrap/Table';
import { useNavigate } from 'react-router-dom';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Container from 'react-bootstrap/esm/Container';
import Modal from 'react-bootstrap/Modal';
import '../.././inputFolder.css'
import Narvbar from '../../../../Narvbar/Narvbar'
import userContext from '../../../../auth/hooks/UseContext';


export default function Listar() {
    const { user } = useContext(userContext)
    const [listarDocumentos, setListarDocumentos] = useState([]);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        nombre_archivo: '',
        archivo: '',
        descripcion: ''
    });

    const [imagen, setImagen] = useState(null);

    const handleFileChange = (e) => {
        setImagen(e.target.files[0]);
    };
    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };


    console.log(listarDocumentos)

    const fetchAdministra = async () => {
        try {
            const response = await fetch('http://10.10.3.117/api/documentos/administrativa/listararchivos', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            const data = await response.json();
            // Ensure data has the expected structure and property
            if (data && data.listarAdministrativa) {
                setlistarPDF(data.listarAdministrativa);
                setListarDocumentos(data.listarAdministrativa);
            } else {
                console.error('la api no responde.');
                // Handle the case where the API data is missing or has an unexpected structure
            }
        } catch (error) {
            console.error('Error fetching impresoras:', error);
        }
    };

    useEffect(() => {
        fetchAdministra();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        
        const rolesPermitidos = ['ADMINISTRADOR', 'SUPERADMINISTRADOR'];

        if (!user || !rolesPermitidos.includes(user.verificar.rol)) {
            alert('No tienes permiso para realizar esta acción');
            return;
        }

        if (!imagen) {
            console.error('No hay archivo para subir');
            return;
        }

        const formDataToSend = new FormData();
        for (const key in formData) {
            formDataToSend.append(key, formData[key]);
        }
        formDataToSend.append('imagen', imagen);

        try {
            const response = await fetch('http://10.10.3.117/api/documentos/administrativa/guardararchivos', {
                method: 'POST',
                body: formDataToSend,
                headers: {
                    'metasploit': `Bearer ${user.token}`, // Asegúrate de enviar el token de autenticación
                }
            });
            console.log(formDataToSend)

            if (response.ok) {
                alert('¡Registro exitoso!');
                fetchAdministra();
                // Redirigir a la página de computadores
            } else {
                console.error('Error en el registro');
                alert('Error en el registro de png y jpg e extensiones no permitidas');
            }
        } catch (error) {
            console.error('Error en la solicitud:', error);
        }
    };


    const [listarPDF, setlistarPDF] = useState([]);
    console.log(listarPDF)

    const enviarMenu = () => {
        navigate('/Home-secundario');
    };
    const enviarMenuPrincipal = () => {
        navigate('/Home');
    };


    //boton de eliminar
    const [showEliminar, setEliminar] = useState(false);
    const handleCerrar = () => setEliminar(false);
    const [idEliminar, setIdEliminar] = useState('');

    const handleDeleteAdministrativa = (id) => {
        setEliminar(true);
        setIdEliminar(id)
    }

    const handleEliminarClick = async () => {
        
        const rolesPermitidos = ['ADMINISTRADOR', 'SUPERADMINISTRADOR'];

        if (!user || !rolesPermitidos.includes(user.verificar.rol)) {
            alert('No tienes permiso para realizar esta acción');
            return;
        }
        try {
            const response = await fetch(`http://10.10.3.117/api/documentos/administrativa/eliminarDocumentos/${idEliminar}`, {
                method: 'DELETE',
                headers: {
                    'metasploit': `Bearer ${user.token}`, // Asegúrate de enviar el token de autenticación
                }
            });

            if (response.status === 200) {

                alert(`Documento eliminado con éxito.`);
                fetchAdministra();
                setEliminar(false);
            } else {
                const data = await response.json();
                const mensajeError = data.msg || 'Error al eliminar el documento.';
                alert(mensajeError);
            }
        } catch (error) {
            console.error('Error al eliminar el documento:', error.message);
            alert('Ha ocurrido un error inesperado. Inténtalo de nuevo más tarde.');
        }
    };

    return (
        <>
            <html lang="en">
                <head>
                    <meta charset="UTF-8" />
                    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                    <title>Administrativo</title>
                </head>
                <body>
                    <Narvbar />
                    <div className='ButtonDirection'>
                            <Button onClick={enviarMenu} className='me-3 buttonNavigattor' size="small">Menu</Button>
                            <Button className='buttonNavigattor' onClick={enviarMenuPrincipal} size="small">Menu principal</Button>
                            </div>
                    <Container className="d-flex justify-content-center align-items-center" style={{ justifyContent: 'center' }}>
                        <Row style={{ display: 'flex', justifyContent: 'center' }}>
                            <h1 className='titleFolder' >Aqui se carga el archivo</h1>
                            <Form  className="modulo-form  mb-5">
                                <Form.Group className="mb-3" >
                                    <Form.Label  className='mb-3' >Nombre del Archivo</Form.Label>
                                    <Form.Control type="text" placeholder="Nombre"
                                        id="nombre_archivo"
                                        name="nombre_archivo"
                                        autoComplete="nombre_archivo"
                                        value={formData.nombre_archivo}
                                        onChange={handleInputChange}
                                        maxLength={255}
                                        required />
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Label  className='mb-3'>Suba el archivo</Form.Label>
                                    <Form.Control type="file" onChange={handleFileChange} />
                                </Form.Group>
                                <Form.Group className="mb-3" >
                                    <Form.Label  className='mb-3'>Descripcion</Form.Label>
                                    <Form.Control type="text" placeholder="Descripcion"
                                        id="descripcion"
                                        name="descripcion"
                                        autoComplete="descripcion"
                                        value={formData.descripcion}
                                        onChange={handleInputChange}
                                        required />
                                </Form.Group>
                                <Button variant="primary" type="submit" onClick={handleSubmit}>
                                    Ingresar
                                </Button>
                            </Form>

                        </Row>
                    </Container>

                    <Card sx={{ maxWidth: 4005, margin: 'auto', mt: 5 }}>
                        <CardContent>
                            <Typography  className='titleTable mb-4' gutterBottom variant="h5" component="div">
                                Documentos subidos
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                <Table striped bordered hover responsive>
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Nombre de archivo</th>
                                            <th>Archivo</th>
                                            <th>Descripcion</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {listarDocumentos.map((documento) => (
                                            <tr key={documento.iud}>
                                                <td>{documento.iud}</td>
                                                <td>{documento.nombre_archivo}</td>
                                                <td>
                                                    {documento.pdf && (
                                                        <a href={`http://10.10.3.117/api/documentos/archivos/administrativa/${documento.iud}`} target="_blank" rel="noopener noreferrer">
                                                            Ver PDF
                                                        </a>
                                                    )}
                                                    {documento.xlsx && (
                                                        <a href={`http://10.10.3.117/api/documentos/archivos/administrativa/${documento.iud}`} target="_blank" rel="noopener noreferrer">
                                                            Ver XLSX
                                                        </a>
                                                    )}
                                                    {documento.docx && (
                                                        <a href={`http://10.10.3.117/api/documentos/archivos/administrativa/${documento.iud}`} target="_blank" rel="noopener noreferrer">
                                                            Ver DOCX
                                                        </a>
                                                    )}
                                                </td>
                                                <td>{documento.descripcion}</td>
                                                <td><Button variant="danger" onClick={() => { handleDeleteAdministrativa(documento.iud) }}   >
                                                    Eliminar
                                                </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </Table>
                            </Typography>
                        </CardContent>
                       
                    </Card>
                    <Modal show={showEliminar} onHide={handleCerrar}>
                        <Modal.Header closeButton>
                            <Modal.Title>Confirmar eliminación</Modal.Title>
                        </Modal.Header>
                        <Modal.Body>¿Estás seguro de que deseas eliminar este documento?</Modal.Body>
                        <Modal.Footer>
                            <Button variant="secondary" onClick={handleCerrar}>
                                Cancelar
                            </Button>
                            <Button variant="primary" onClick={handleEliminarClick}>
                                Eliminar
                            </Button>
                        </Modal.Footer>
                    </Modal>

                </body>
            </html>
        </>
    )
}
