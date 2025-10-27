document.addEventListener("DOMContentLoaded", function () {
  const testimonios = [
    {
      texto: "El servicio fue impecable. Puntuales y muy profesionales.",
      autor: "Miguel Borja"
    },
    {
      texto: "Excelente atención. La limpieza y el desagote fueron rápidos y efectivos.",
      autor: "Gonzalo Martinez"
    },
    {
      texto: "Muy recomendables, sobre todo para eventos. ¡Gracias Mendosan!",
      autor: "Ciro Martinez"
    }
  ];

  let index = 0;

  const contenedor = document.getElementById("testimoneo-container");
  const autor = document.getElementById("testimoneo-autor");

  function mostrarTestimonio() {
    const t = testimonios[index];
    contenedor.innerHTML = `"${t.texto}"`;
    autor.innerText = `— ${t.autor}`;
  }

  document.getElementById("prev").addEventListener("click", () => {
    index = (index - 1 + testimonios.length) % testimonios.length;
    mostrarTestimonio();
  });

  document.getElementById("next").addEventListener("click", () => {
    index = (index + 1) % testimonios.length;
    mostrarTestimonio();
  });

  mostrarTestimonio();
});
