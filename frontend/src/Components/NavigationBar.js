import React from 'react';
import { Navbar, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default class NavigationBar extends React.Component {
    render() {
        return (
            <Navbar bg="dark" variant="dark">
                <Link to="/" className="navbar-brand">
                    <img
                        src="https://gaadiwaadi.com/wp-content/uploads/2017/03/Tata-RaceMo-2.jpg"
                        width="30"
                        height="30"
                        alt="Logo"
                    />{' '}
                    Gestion Voitures
                </Link>
                <Nav className="me-auto">
                    <Link to="/add" className="nav-link">Ajouter Voiture</Link>
                    <Link to="/list" className="nav-link">Liste Voitures</Link>
                </Nav>
            </Navbar>
        );
    }
}
