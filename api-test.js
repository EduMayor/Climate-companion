const claveApi = 'c1420ed48dbe4773810154352251309';
const idioma = 'es';
const ciudad = 'Huancayo';

const apiClimaActual = `https://api.weatherapi.com/v1/current.json?q=${ciudad}&lang=${idioma}&key=${claveApi}`;

const response = await fetch(apiClimaActual);
data = await response.json();

console.log(data.current.condition)