import React, { Component } from "react";
import { Card, Form, Button, Col, Row } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlusSquare,
  faSave,
  faUndo,
} from "@fortawesome/free-solid-svg-icons";
import axios from "axios";

export default class Voiture extends Component {
  constructor(props) {
    super(props);
    this.state = {
      marque: "",
      modele: "",
      couleur: "",
      immatricule: "",
      annee: "",
      prix: "",
      proprietaireId: "",
      proprietaires: [], // ✅ Liste des propriétaires
    };
  }

  componentDidMount() {
    // URL dynamique selon Docker ou localhost
    const API_URL =
      window.location.hostname === "localhost"
        ? "http://localhost:8080/proprietaires"
        : "http://backend:8080/proprietaires";

    axios
      .get(API_URL)
      .then((res) => {
        this.setState({ proprietaires: res.data });
      })
      .catch((err) =>
        console.error("Erreur lors de la récupération des propriétaires :", err)
      );
  }

  resetVoiture = () => {
    this.setState({
      marque: "",
      modele: "",
      couleur: "",
      immatricule: "",
      annee: "",
      prix: "",
      proprietaireId: "",
    });
  };

  voitureChange = (event) => {
    this.setState({ [event.target.name]: event.target.value });
  };

  submitVoiture = async (event) => {
    event.preventDefault();
    const voiture = { ...this.state };
    delete voiture.proprietaires; // on ne veut pas envoyer la liste des propriétaires

    const API_URL =
      window.location.hostname === "localhost"
        ? "http://localhost:8080/voitures"
        : "http://backend:8080/voitures";

    try {
      const response = await axios.post(API_URL, voiture);
      if (response.status === 200 || response.status === 201) {
        alert("Voiture ajoutée avec succès !");
        this.resetVoiture();
      } else {
        alert("Erreur lors de l'ajout de la voiture !");
      }
    } catch (error) {
      console.error("Erreur lors de l'ajout :", error);
      alert("Erreur lors de l'ajout de la voiture !");
    }
  };

  render() {
    return (
      <Card className="border border-dark bg-dark text-white">
        <Card.Header>
          <FontAwesomeIcon icon={faPlusSquare} /> Ajouter une Voiture
        </Card.Header>

        <Form onReset={this.resetVoiture} onSubmit={this.submitVoiture}>
          <Card.Body>
            <Row>
              <Form.Group as={Col}>
                <Form.Label>Marque</Form.Label>
                <Form.Control
                  required
                  name="marque"
                  type="text"
                  value={this.state.marque}
                  onChange={this.voitureChange}
                  className="bg-dark text-white"
                  placeholder="Entrez Marque Voiture"
                />
              </Form.Group>

              <Form.Group as={Col}>
                <Form.Label>Modèle</Form.Label>
                <Form.Control
                  required
                  name="modele"
                  type="text"
                  value={this.state.modele}
                  onChange={this.voitureChange}
                  className="bg-dark text-white"
                  placeholder="Entrez Modèle Voiture"
                />
              </Form.Group>
            </Row>

            <Row className="mt-3">
              <Form.Group as={Col}>
                <Form.Label>Couleur</Form.Label>
                <Form.Control
                  required
                  name="couleur"
                  type="text"
                  value={this.state.couleur}
                  onChange={this.voitureChange}
                  className="bg-dark text-white"
                  placeholder="Entrez Couleur Voiture"
                />
              </Form.Group>

              <Form.Group as={Col}>
                <Form.Label>Immatricule</Form.Label>
                <Form.Control
                  required
                  name="immatricule"
                  type="text"
                  value={this.state.immatricule}
                  onChange={this.voitureChange}
                  className="bg-dark text-white"
                  placeholder="Entrez Immatricule Voiture"
                />
              </Form.Group>
            </Row>

            <Row className="mt-3">
              <Form.Group as={Col}>
                <Form.Label>Année</Form.Label>
                <Form.Control
                  required
                  name="annee"
                  type="number"
                  value={this.state.annee}
                  onChange={this.voitureChange}
                  className="bg-dark text-white"
                  placeholder="Entrez Année"
                />
              </Form.Group>

              <Form.Group as={Col}>
                <Form.Label>Prix</Form.Label>
                <Form.Control
                  required
                  name="prix"
                  type="number"
                  value={this.state.prix}
                  onChange={this.voitureChange}
                  className="bg-dark text-white"
                  placeholder="Entrez Prix"
                />
              </Form.Group>
            </Row>

            <Row className="mt-3">
              <Form.Group as={Col}>
                <Form.Label>Propriétaire</Form.Label>
                <Form.Control
                  as="select"
                  required
                  name="proprietaireId"
                  value={this.state.proprietaireId}
                  onChange={this.voitureChange}
                  className="bg-dark text-white"
                >
                  <option value="">-- Sélectionnez un propriétaire --</option>
                  {this.state.proprietaires.map((p) => (
                    <option key={p.proprietaireid} value={p.proprietaireid}>
                      {p.nom} {p.prenom}
                    </option>
                  ))}
                </Form.Control>
              </Form.Group>
            </Row>
          </Card.Body>

          <Card.Footer style={{ textAlign: "right" }}>
            <Button size="sm" variant="success" type="submit">
              <FontAwesomeIcon icon={faSave} /> Submit
            </Button>{" "}
            <Button size="sm" variant="info" type="reset">
              <FontAwesomeIcon icon={faUndo} /> Reset
            </Button>
          </Card.Footer>
        </Form>
      </Card>
    );
  }
}
