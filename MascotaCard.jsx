import React from 'react';
import './MascotaCard.css'; // Asegúrate de que este archivo exista y tenga los estilos

const MascotaCard = ({ nombre, raza, edad, especie, descripcion, caracteristicas }) => {
  // Función para determinar la clase según la especie
  const getEspecieClass = (especie) => {
    switch (especie.toLowerCase()) {
      case 'perro':
        return 'mascota-card perro';
      case 'gato':
        return 'mascota-card gato';
      case 'ave':
        return 'mascota-card ave';
      default:
        return 'mascota-card';
    }
  };

  return (
    <div className={getEspecieClass(especie)}>
      <h2>{nombre}</h2>
      <p><strong>Raza:</strong> {raza}</p>
      <p><strong>Edad:</strong> {edad} años</p>
      <p><strong>Especie:</strong> {especie}</p>
      <p><strong>Descripción:</strong> {descripcion}</p>
      <p><strong>Características:</strong> {caracteristicas}</p>
    </div>
  );
};

export default MascotaCard;