import React, { Component } from "react";
import axios from "axios";
import { Card, Table, ButtonGroup, Button } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faList, faEdit, faTrash } from "@fortawesome/free-solid-svg-icons";

export default class VoitureListe extends Component {
  constructor(props) {
    super(props);
    this.state = {
      voitures: [],
    };
  }

  componentDidMount() {
    // Définir l'URL selon l'environnement (Docker ou localhost)
    const API_URL =
      window.location.hostname === "localhost"
        ? "http://localhost:8080/api/voitures"
        : "http://backend:8080/api/voitures";

    // Récupérer la liste des voitures
    axios
      .get(API_URL)
      .then((response) => {
        console.log("Voitures récupérées :", response.data); // debug
        // Remplacer complètement le tableau pour éviter les doublons
        this.setState({ voitures: response.data });
      })
      .catch((error) =>
        console.error("Erreur lors de la récupération des voitures :", error)
      );
  }

  // Fonction pour supprimer une voiture
  deleteVoiture = (voitureId) => {
    if (window.confirm("Voulez-vous vraiment supprimer cette voiture ?")) {
      const API_URL =
        window.location.hostname === "localhost"
          ? `http://localhost:8080/api/voitures/${voitureId}`
          : `http://backend:8080/api/voitures/${voitureId}`;

      axios
        .delete(API_URL)
        .then((response) => {
          if (response.status === 200 || response.status === 204) {
            this.setState((prevState) => ({
              voitures: prevState.voitures.filter((v) => v.id !== voitureId),
            }));
            alert("Voiture supprimée avec succès !");
          }
        })
        .catch((error) => {
          console.error("Erreur lors de la suppression :", error);
          alert("Erreur lors de la suppression !");
        });
    }
  };

  render() {
    return (
      <Card className="border border-dark bg-dark text-white">
        <Card.Header>
          <FontAwesomeIcon icon={faList} /> Liste des Voitures
        </Card.Header>
        <Card.Body>
          <Table striped bordered hover variant="dark">
            <thead>
              <tr>
                <th>Marque</th>
                <th>Couleur</th>
                <th>Année</th>
                <th>Prix</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {this.state.voitures.length === 0 ? (
                <tr align="center">
                  <td colSpan="5">Aucune Voiture n’est disponible</td>
                </tr>
              ) : (
                this.state.voitures.map((voiture) => (
                  <tr key={voiture.id}>
                    <td>{voiture.marque}</td>
                    <td>{voiture.couleur}</td>
                    <td>{voiture.annee}</td>
                    <td>{voiture.prix}</td>
                    <td align="center">
                      <ButtonGroup>
                        <Button size="sm" variant="outline-primary">
                          <FontAwesomeIcon icon={faEdit} />
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => this.deleteVoiture(voiture.id)}
                          variant="outline-danger"
                        >
                          <FontAwesomeIcon icon={faTrash} />
                        </Button>
                      </ButtonGroup>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    );
  }
}
