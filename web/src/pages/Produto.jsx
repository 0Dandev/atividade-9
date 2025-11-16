import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Spinner, Button } from 'react-bootstrap';

// URL base da API
const API_URL = "https://proweb.leoproti.com.br/produtos";

function Produto() {
  const { id } = useParams(); // Pega o ":id" da URL
  const [produto, setProduto] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Busca os dados do produto específico usando o ID da URL
    axios.get(`${API_URL}/${id}`)
      .then(response => {
        setProduto(response.data); // Armazena o produto no state
        setLoading(false);
      })
      .catch(error => {
        console.error("Houve um erro ao buscar o produto!", error);
        setLoading(false);
      });
  }, [id]); // O [id] faz com que isso rode de novo se o ID mudar

  // Se estiver carregando
  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" />
      </Container>
    );
  }

  // Se o produto não for encontrado
  if (!produto) {
    return (
      <Container className="text-center mt-5">
        <h2>Produto não encontrado.</h2>
        <Link to="/">
          <Button variant="primary">Voltar para a Home</Button>
        </Link>
      </Container>
    );
  }

  // Mostra o produto
  return (
    <Container className="mt-5">
      <Row>
        <Col md={6}>
          <Card.Img 
            variant="top" 
            // --- CORREÇÃO AQUI ---
            src={`https://proweb.leoproti.com.br${produto.image}`} 
            alt={produto.nome} 
          />
        </Col>
        <Col md={6}>
          <h2>{produto.nome}</h2>
          <p className="lead">Preço: R$ {produto.preco}</p>
          <p>Categoria: {produto.categoria.nome}</p>
          <hr />
          <h4>Descrição</h4>
          <p>{produto.descricao}</p>
          <Link to="/">
            <Button variant="outline-primary">Voltar para a Lista</Button>
          </Link>
        </Col>
      </Row>
    </Container>
  );
}

export default Produto;