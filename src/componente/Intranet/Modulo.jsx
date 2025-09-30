import React, { useState, useEffect, useContext } from 'react';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import '../Intranet/Modulo.css'
import Container from 'react-bootstrap/esm/Container';
import { useNavigate } from 'react-router-dom';
import Narvbar from '../../Narvbar/Narvbar';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { Table } from 'react-bootstrap';




export default function Modulo() {
  const [formData, setFormData] = useState({
    nombre_archivo: '',
    archivo: '',
    descripcion: ''
  });

  const [coleccion, setColeccion] = useState('');
  const [termino, setTermino] = useState('');
  const [descripcion, setDescripcion] = useState('');




  const navigate = useNavigate();


  const obtenerDocumentos = async () => {
    try {
      let url;

      if (coleccion && termino) {
        url = `http://localhost:8080/api/buscador/${coleccion}/${termino}`;
      } else if (!coleccion && termino) {
        // Si no se selecciona una colección pero se especifica un término de búsqueda, buscar en todas las colecciones
        //url = `http://10.10.3.117/api/buscador/todos/${termino}`;
      } else {
        // Si no se especifica ni colección ni término, obtener todos los documentos sin filtrar
        //url = 'http://10.10.3.117/api/buscador/todos';
      }

      const respuesta = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!respuesta.ok) {
        throw new Error(`Error en la solicitud: ${respuesta.statusText}`);
      }

      const datos = await respuesta.json();

      if (datos && Array.isArray(datos.results)) {
        const filteredDocuments = datos.results.map(doc => ({
          iud: doc.iud,
          nombre_archivo: doc.nombre_archivo,
          descripcion: doc.descripcion,
          fecha_carga: doc.fecha_carga,
          pdf: doc.pdf,
          docx: doc.docx,
          xlsx: doc.xlsx,
          coleccion: doc.coleccion,
        }));

        setListarDocumentos(filteredDocuments);
      } else {
        console.error('La respuesta de la API no es un arreglo esperado:', datos);
        setListarDocumentos(listarDocumentos);
      }
    } catch (error) {
      console.error('Error al obtener documentos:', error);
      setListarDocumentos([]);
    }
  };
  const manejarSubmit = (e) => {
    e.preventDefault();
  
    // Modificar el término de búsqueda para que sea insensible a mayúsculas y minúsculas utilizando una expresión regular (regex)
    const terminoBusqueda = new RegExp(`(${termino}|${descripcion})`, 'i');
    console.log('Término de búsqueda regex:', terminoBusqueda); // Verifica si la expresión regular se crea correctamente
  
    // Llamar a la función para obtener los documentos con el término de búsqueda modificado
    obtenerDocumentos(terminoBusqueda);
  };

  

  useEffect(() => {
    obtenerDocumentos(); // Cargar documentos al montar el componente inicialmente
  }, []);

  const [listarDocumentos, setListarDocumentos] = useState([]);

  const fetchAllDocuments = async () => {
    const endpoints = [
      { url: 'http://localhost:8080/api/documentos/tecnologia/listararchivos', coleccion: 'tecnologia' },
      { url: 'http://localhost:8080/api/documentos/talento/listararchivos', coleccion: 'talento' },
      { url: 'http://localhost:8080/api/documentos/juridica/listararchivos', coleccion: 'juridica' },
      { url: 'http://localhost:8080/api/documentos/financiera/listararchivos', coleccion: 'financiera' },
      { url: 'http://localhost:8080/api/documentos/administrativa/listararchivos', coleccion: 'administrativa' },
      { url: 'http://localhost:8080/api/documentos/riesgos/listararchivos', coleccion: 'riesgos' },
      { url: 'http://localhost:8080/api/documentos/urgencias/listararchivos', coleccion: 'urgencias' },
      { url: 'http://localhost:8080/api/documentos/promocion/listararchivos', coleccion: 'promocion' },
      { url: 'http://localhost:8080/api/documentos/partos/listararchivos', coleccion: 'partos' },
      { url: 'http://localhost:8080/api/documentos/diagnostico/listararchivos', coleccion: 'diagnostico' },
      { url: 'http://localhost:8080/api/documentos/asistencial/listararchivos', coleccion: 'asistencia' },
      { url: 'http://localhost:8080/api/documentos/planeacion/listararchivos', coleccion: 'planeacion' },
      { url: 'http://localhost:8080/api/documentos/mercadeo/listararchivos', coleccion: 'mercadeo' },
      { url: 'http://localhost:8080/api/documentos/calidad/listararchivos', coleccion: 'calidad' },
      { url: 'http://localhost:8080/api/documentos/modulo/listararchivos', coleccion: 'modulo' },
    ];

    try {
      const fetches = endpoints.map(endpoint =>
        fetch(endpoint.url, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        })
          .then(response => response.json())
          .then(data => {
            if (data && Array.isArray(data.listarTecnologia)) {
              return data.listarTecnologia.map(doc => ({ ...doc, coleccion: endpoint.coleccion }));
            } else if (data && Array.isArray(data.listarTalento)) {
              return data.listarTalento.map(doc => ({ ...doc, coleccion: endpoint.coleccion }));
            } else if (data && Array.isArray(data.listarJuridica)) {
              return data.listarJuridica.map(doc => ({ ...doc, coleccion: endpoint.coleccion }));
            } else if (data && Array.isArray(data.listarFinanciera)) {
              return data.listarFinanciera.map(doc => ({ ...doc, coleccion: endpoint.coleccion }));
            } else if (data && Array.isArray(data.listarAdministrativa)) {
              return data.listarAdministrativa.map(doc => ({ ...doc, coleccion: endpoint.coleccion }));
            } else if (data && Array.isArray(data.listarRiesgos)) {
              return data.listarRiesgos.map(doc => ({ ...doc, coleccion: endpoint.coleccion }));
            } else if (data && Array.isArray(data.listarUrgencias)) {
              return data.listarUrgencias.map(doc => ({ ...doc, coleccion: endpoint.coleccion }));
            } else if (data && Array.isArray(data.listarPromocion)) {
              return data.listarPromocion.map(doc => ({ ...doc, coleccion: endpoint.coleccion }));
            } else if (data && Array.isArray(data.listarPartos)) {
              return data.listarPartos.map(doc => ({ ...doc, coleccion: endpoint.coleccion }));
            } else if (data && Array.isArray(data.listarDiagnostico)) {
              return data.listarDiagnostico.map(doc => ({ ...doc, coleccion: endpoint.coleccion }));
            } else if (data && Array.isArray(data.listarAsistencial)) {
              return data.listarAsistencial.map(doc => ({ ...doc, coleccion: endpoint.coleccion }));
            } else if (data && Array.isArray(data.listarPlaneacion)) {
              return data.listarPlaneacion.map(doc => ({ ...doc, coleccion: endpoint.coleccion }));
            } else if (data && Array.isArray(data.listarMercadeo)) {
              return data.listarMercadeo.map(doc => ({ ...doc, coleccion: endpoint.coleccion }));
            } else if (data && Array.isArray(data.listarCalidad)) {
              return data.listarCalidad.map(doc => ({ ...doc, coleccion: endpoint.coleccion }));
            } else if (data && Array.isArray(data.listarIntranet)) {
              return data.listarIntranet.map(doc => ({ ...doc, coleccion: endpoint.coleccion }));
            } else {
              console.warn(`La respuesta de ${endpoint.url} no contiene documentos válidos:`, data);
              return [];
            }
          })
          .catch(error => {
            console.error(`Error al obtener documentos de ${endpoint.url}:`, error);
            return [];
          })
      );

      const responses = await Promise.all(fetches);
      const combinedDocuments = responses.flat();

      const filteredDocuments = combinedDocuments.map(doc => ({
        iud: doc.iud,
        nombre_archivo: doc.nombre_archivo,
        descripcion: doc.descripcion,
        fecha_carga: doc.fecha_carga,
        pdf: doc.pdf,
        docx: doc.docx,
        xlsx: doc.xlsx,
        coleccion: doc.coleccion // Asegura que cada documento tenga la propiedad 'coleccion'
      }));

      setListarDocumentos(filteredDocuments);
    } catch (error) {
      console.error('Error fetching documentos:', error);
    }
  };

  useEffect(() => {
    fetchAllDocuments();
  }, []);





  const getDocumentLink = (coleccion, iud, tipoArchivo) => {
    // Asegurarse de que el tipo de archivo sea válido
    if (!['pdf', 'xlsx', 'docx'].includes(tipoArchivo)) {
      console.error('Tipo de archivo no válido:', tipoArchivo);
      return null;
    }
  
    // Devolver la URL correspondiente según el tipo de archivo
    const url = `http://10.10.3.117:8080/api/documentos/archivos/${coleccion}/${iud}`;
  
    // Si es PDF, agregar la propiedad 'download' para evitar la descarga directa
    if (tipoArchivo === 'pdf') {
      return `${url}#toolbar=0`;  // Agregar #toolbar=0 para ocultar la barra de herramientas de descarga de PDF
    } else {
      return url;
    }
  };
  

  const enviarMenu = () => {
    navigate('/Home-secundario');
  };

  return (
    <>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Intranet</title>
        </head>
        <body style={{background: 'linear-gradient(to bottom, #F5F086, #9A7503)', height:'auto'}}>
          <Narvbar />
          <Container className="d-flex justify-content-center align-items-center" style={{ justifyContent: 'center' }}>
            <Row style={{ display: 'flex', justifyContent: 'center' }}>
              <h1 className='titleFolders'>Buscamos los documentos</h1>
              <Form className='FormSearchDocument' onSubmit={manejarSubmit}>
                <Form.Group className="mb-3 inputNameFolders" controlId="exampleForm.ControlInput1">
                  <Form.Label>Nombre de archivo</Form.Label>
                  <Form.Control type="text" placeholder="Ingrese el nombre del archivo" value={termino} onChange={(e) => setTermino(e.target.value)} />
                </Form.Group>
                <Form.Group className="mb-3 inputDescriptionFolders">
                  <Form.Label>Descripción</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Descripción del archivo"
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                  />
                </Form.Group>
                
              </Form>
              
              {listarDocumentos.length > 0 && (
                <Table striped bordered hover responsive>
                  <thead >
                    <tr>
                      <th>ID</th>
                      <th>Nombre de archivo</th>
                      <th>Archivo</th>
                      <th>Descripción</th>
                      <th>Fecha carga</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.isArray(listarDocumentos) && listarDocumentos.map((documento) => {
                      // Verificar si el término de búsqueda está presente en el nombre del archivo o en la descripción
                      if (termino && !(documento.nombre_archivo.includes(termino) || documento.descripcion.includes(termino))) {
                        // Si el término de búsqueda no está presente en el nombre del archivo o la descripción, omitir este documento
                        return null;
                      }
                      // Imprime todo el objeto documento
                      return (
                        <tr key={documento.iud}>
                          <td>{documento.iud}</td>
                          <td>{documento.nombre_archivo}</td>
                          <td>
                            {documento.pdf && (
                              <a href={getDocumentLink(documento.coleccion, documento.iud, 'pdf')} target="_blank" rel="noopener noreferrer">
                                Ver PDF
                              </a>
                            )}
                            {documento.xlsx && (
                              <a href={getDocumentLink(documento.coleccion, documento.iud, 'xlsx')} target="_blank" rel="noopener noreferrer">
                                Ver XLSX
                              </a>
                            )}
                            {documento.docx && (
                              <a href={getDocumentLink(documento.coleccion, documento.iud, 'docx')} target="_blank" rel="noopener noreferrer">
                                Ver DOCX
                              </a>
                            )}
                          </td>
                          <td>{documento.descripcion}</td>
                          <td>{documento.fecha_carga}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </Table>
              )}
            </Row>
          </Container>

        </body>
      </html>
    </>
  )
}
