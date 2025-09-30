import React from 'react';
import my_photo from '/images/qqq1.jpg';

const About = () => {
    return (
        <section id="about" className="container my-5">
            <div className="row align-items-center">
                <div className="col-md-4">
                    <img src={my_photo} alt="Фото" className="img-fluid rounded-circle" />
                </div>
                <div className="col-md-8">
                    <h2>О себе</h2>
                    <p>Привет! Меня зовут Александр Бовтрюк. Здесь я расскажу о своих интересах, проектах и опыте.</p>
                    <ul>
                        <li>Возраст: 18</li>
                        <li>Город: Владивосток</li>
                        <li>Интересы: нету</li>
                        <li>Стек технологий: Django + React</li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default About;