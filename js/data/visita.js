// Datos de la visita. Los precios están en soles y 0 significa gratis.
export const visita = {
  horarios: [
    { dia: 'Lunes', cerrado: true },
    { dia: 'Martes', abre: '10:00', cierra: '18:00' },
    { dia: 'Miércoles', abre: '10:00', cierra: '18:00' },
    { dia: 'Jueves', abre: '10:00', cierra: '20:30' },
    { dia: 'Viernes', abre: '10:00', cierra: '18:00' },
    { dia: 'Sábado', abre: '09:30', cierra: '19:00' },
    { dia: 'Domingo', abre: '09:30', cierra: '14:00' },
  ],
  tarifas: [
    { tipo: 'General', precio: 12, nota: 'Desde los 13 años' },
    { tipo: 'Estudiantes', precio: 6.5, nota: 'Con carné vigente' },
    { tipo: 'Niños', precio: 0, nota: 'Hasta los 12 años' },
    { tipo: 'Inventores', precio: 0, nota: 'Presentando un invento que no funcione' },
  ],
  direccion: 'Pasaje del Engranaje 404, Villa Tuerca',
};
