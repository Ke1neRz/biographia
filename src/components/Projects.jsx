import React from 'react';
import shopImage from '/images/shop.png';
import dentistImage from '/images/dantist.png';
import spaImage from '/images/spa.png';


const Projects = () => {
    return (
      <section id="projects" className="container my-5">
        <h2 className="text-center mb-3">Часть моих пет-проектов</h2>
        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="card">
              <img src={shopImage} className="card-img-top" alt="Проект 1" />
              <div className="card-body">
                <h5 className="card-title">Магазинчик</h5>
                <p className="card-text">Написан: 05.02.2024г</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card">
              <img src={dentistImage} className="card-img-top" alt="Проект 2" />
              <div className="card-body">
                <h5 className="card-title">Стоматология</h5>
                <p className="card-text">Написан: 09.11.2023г</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card">
              <img src={spaImage} className="card-img-top" alt="Проект 3" />
              <div className="card-body">
                <h5 className="card-title">Спа салончик</h5>
                <p className="card-text">Написан: 05.06.2025г</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
};

export default Projects;