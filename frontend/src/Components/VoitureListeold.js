import React, { Component } from 'react';
import axios from 'axios';
import { Card, Table, ButtonGroup, Button } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faList, faEdit, faTrash} from '@fortawesome/free-solid-svg-icons';


export default class VoitureListe extends Component {
    constructor(props) {
        super(props);
        this.state = {
            voitures: []
        };
    }

    componentDidMount() {
        axios.get("http://localhost:8080/voitures")
            .then(response => {
                this.setState({ voitures: response.data });
            })
            .catch(error => {
                console.error("Erreur lors de la récupération des voitures :", error);
            });
    }
    deleteVoiture = (voitureId) => {
        if (window.confirm("Voulez-vous vraiment supprimer cette voiture ?")) {
            axios.delete(`http://localhost:8080/voitures/${voitureId}`)
                .then(response => {
                    if (response.status === 200 || response.status === 204) {
                        this.setState({
                            voitures: this.state.voitures.filter(v => v.id !== voitureId)
                        });
                        alert("Voiture supprimée avec succès !");
                    }
                })
                .catch(error => {
                    console.error("Erreur lors de la suppression :", error);
                    alert("Erreur lors de la suppression !");
                });
        }
    };

    render() {
        return (
            <Card className="border border-dark bg-dark text-white">
                <Card.Header> <FontAwesomeIcon icon={faList} /> Liste des Voitures</Card.Header>
                <Card.Body>
                    <Table className="text-white">
                        <thead>
                        <tr>
                            <th>Marque</th>
                            <th>Couleur</th>
                            <th>Année</th>
                            <th>Prix</th>
                            <th></th>
                        </tr>
                        </thead>
                        <tbody>
                        {this.state.voitures.length === 0 ? (
                            <tr align="center">
                                <td colSpan="4">Aucune Voiture n’est disponible</td>
                            </tr>
                        ) : (
                            this.state.voitures.map((voiture, index) => (
                                <tr key={index}>
                                    <td>{voiture.marque}</td>
                                    <td>{voiture.couleur}</td>
                                    <td>{voiture.annee}</td>
                                    <td>{voiture.prix}</td>

                                        <td colSpan="4" align="center">
                                            <ButtonGroup>
                                                <Button size="sm"  variant="outline-primary">
                                                    <FontAwesomeIcon icon={faEdit} />
                                                </Button>
                                                <Button size="sm" onClick={this.deleteVoiture.bind(this,voiture.id)} variant="outline-danger">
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
