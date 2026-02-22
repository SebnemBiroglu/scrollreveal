ScrollReveal().reveal('#img-1', {
    delay: 200,
    distance: '50px',
    origin: 'left',
    duration: 1000

});

ScrollReveal().reveal('#img-2', {
    delay: 300,
    scale: 0.5,
    duration: 1200,
    easing: 'cubic-bezier(0.5, 0, 0, 1)'
});

ScrollReveal().reveal('#img-3', {
    delay: 200,
    distance: '150px',
    origin: 'top',
    rotate: { x: 20, z: 20 }
});

ScrollReveal().reveal('#img-4', {
    delay: 400,
    rotate: { x: 100, y: 0, z: 0 },
    duration: 1500
});

ScrollReveal().reveal('#img-5', {
    delay: 200,
    distance: '80px',
    origin: 'bottom',
    opacity: 0,
    duration: 2000
});