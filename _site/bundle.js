// random image generator

let images = [
    {src: '/img/oranges.jpg',
    alt: 'A watercolour and ink illustration of sliced oranges.',
    accent_colour: "#ee6020"},
    {src:'/img/bag.jpg',
    alt: 'A watercolour and ink illustration of flowers coming out of a plastic bag.',
    accent_colour: "#de7097"},
    {src:'/img/holga.jpg',
    alt: 'A marker and ink illustration of a Holga film camera.',
    accent_colour: "#6C75CB"}];

let select_images = Math.floor(Math.random() * images.length);

let main_image = document.getElementById("main_image");

let img = document.createElement("img");

img.src = images[select_images].src;
img.alt = images[select_images].alt;

main_image.appendChild(img);

// set accent colour to match random image

const root = document.documentElement;

const currentColor = getComputedStyle(root).getPropertyValue('--accent-colour');

root.style.setProperty('--accent-colour', images[select_images].accent_colour);
