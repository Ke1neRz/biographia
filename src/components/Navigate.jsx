import React from 'react';
import { Link } from 'react-router-dom';


const Navigate = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
                <a className="navbar-brand" href="#">Biography</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <a className="nav-link" href="#about">О себе</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#projects">Проекты</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#footer">Контакты</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};
  
export default Navigate;