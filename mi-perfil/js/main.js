const nombre = "Danna Melisa Acevedo Moreno";
const rol = "Desarrolladora de software en formación";
const ciudad = "Por definir";
const aniosPractica = 0;
let disponible = true;
const correo = "dannamelisaacevedo@gmail.com";
const github = "https://github.com/Nani-Acev/mi-primera-web";
const frase = "Tu portafolio habla de ti; tu código también.";
const sitioWeb = null;

const datosPerfil = [
    { dato: "nombre", valor: nombre },
    { dato: "rol", valor: rol },
    { dato: "ciudad", valor: ciudad },
    { dato: "aniosPractica", valor: aniosPractica },
    { dato: "disponible", valor: disponible },
    { dato: "correo", valor: correo },
    { dato: "github", valor: github },
    { dato: "frase", valor: frase },
    { dato: "sitioWeb", valor: sitioWeb },
];

console.table(datosPerfil.map(({ dato, valor }) => ({
    dato,
    valor,
    tipo: typeof valor,
})));
console.info("sitioWeb es null porque aún no se ha definido un sitio web; undefined indicaría que la variable no tiene un valor asignado.");

const tarjeta = `
╔══════════════════════════════════════════════╗
  ${nombre}
  ${rol}
  Ciudad: ${ciudad}
  Años de práctica: ${aniosPractica}
  Disponible: ${disponible ? "Sí" : "No"}
  Correo: ${correo}
  GitHub: ${github}
  Sitio web: ${sitioWeb ?? "Por definir"}

  "${frase}"
╚══════════════════════════════════════════════╝
`;

console.log(tarjeta);
