function pintar(elemento, color = 'green') {
    elemento.style.backgroundColor = color;
}

const ele = document.getElementById("ele1");

// Al hacer clic, pasamos el elemento ('ele') y el color 'yellow' como argumento
ele.addEventListener("click", function() {
    pintar(ele, 'yellow');
});