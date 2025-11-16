import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Spinner } from 'react-bootstrap';

// URL da API
const API_URL = "https://proweb.leoproti.com.br/produtos";

function Home() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(API_URL)
      .then(response => {
        setProdutos(response.data); 
        setLoading(false); 
      })
      .catch(error => {
        console.error("Houve um erro ao buscar os produtos!", error);
        setLoading(false);
      });
  }, []); 

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Carregando...</span>
        </Spinner>
      </Container>
    );
  }

  return (
    <Container className="mt-5">
      <h1 className="mb-4">Lista de Produtos</h1>
      <Row>
        {produtos.map(produto => (
          <Col md={4} key={produto.id} className="mb-4">
            <Card>
              <Card.Img 
                variant="top" 
                // AQUI ESTÁ A CORREÇÃO
                src={`https://proweb.leoproti.com.br${produto.image}`} 
                alt={produto.nome} 
              />
              <Card.Body>
                <Card.Title>{produto.nome}</Card.Title>
                <Card.Text>
                  Preço: R$ {produto.preco}
                </Card.Text>
                <Link to={`/produto/${produto.id}`} className="btn btn-primary">
                  Ver Detalhes
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Home;