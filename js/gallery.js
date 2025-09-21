// Funcionalidad de la galería: modal para ver imágenes ampliadas

// Obtener elementos del modal si existen
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const closeBtn = document.getElementsByClassName('close')[0];

if (modal && modalImg && closeBtn) {
    // Obtener todas las imágenes de la galería
    const images = document.querySelectorAll('.gallery-grid img');

    // Agregar evento de clic a cada imagen
    images.forEach(img => {
        img.onclick = function() {
            modal.style.display = 'block';
            modalImg.src = this.src;
            modalImg.alt = this.alt;
        }
    });

    // Cerrar modal al hacer clic en la X
    closeBtn.onclick = function() {
        modal.style.display = 'none';
    }

    // Cerrar modal al hacer clic fuera de la imagen
    modal.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    }
}

// Funcionalidad de la galería detallada: filtros y carrusel por proyecto (solo si existen los elementos)

const projectCards = document.querySelectorAll('.project-card');
const filterButtons = document.querySelectorAll('.filter-btn');

if (projectCards.length > 0) {
    // Funcionalidad de filtros para tarjetas de proyecto
    if (filterButtons.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remover clase active de todos
                filterButtons.forEach(b => b.classList.remove('active'));
                // Agregar clase active al botón clicado
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                projectCards.forEach(card => {
                    if (filter === 'all' || card.getAttribute('data-category') === filter) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // Hacer clic en tarjeta de proyecto para abrir modal con carrusel
    if (modal && modalImg) {
        projectCards.forEach(card => {
            card.addEventListener('click', () => {
                const imagesData = card.querySelector('img').getAttribute('data-images');
                const images = imagesData.split(',');

                // Crear carrusel en el modal
                modalImg.src = images[0];
                modalImg.alt = card.querySelector('h3').textContent;

                // Si hay más de una imagen, agregar navegación
                if (images.length > 1) {
                    let currentImageIndex = 0;

                    // Crear botones de navegación si no existen
                    let prevModalBtn = modal.querySelector('.modal-prev');
                    let nextModalBtn = modal.querySelector('.modal-next');

                    if (!prevModalBtn) {
                        prevModalBtn = document.createElement('button');
                        prevModalBtn.className = 'carousel-btn modal-prev';
                        prevModalBtn.innerHTML = '<';
                        modal.appendChild(prevModalBtn);
                    }

                    if (!nextModalBtn) {
                        nextModalBtn = document.createElement('button');
                        nextModalBtn.className = 'carousel-btn modal-next';
                        nextModalBtn.innerHTML = '>';
                        modal.appendChild(nextModalBtn);
                    }

                    // Función para cambiar imagen
                    const changeImage = (direction) => {
                        
                        currentImageIndex = (currentImageIndex + direction + images.length) % images.length;
                        modalImg.src = images[currentImageIndex];
                        console.log("No pacha nada");
                        console.log(images[currentImageIndex]);
                    };

                    // Eventos de botones
                    prevModalBtn.onclick = () => changeImage(-1);
                    nextModalBtn.onclick = () => changeImage(1);

                    // Mostrar botones
                    prevModalBtn.style.display = 'block';
                    nextModalBtn.style.display = 'block';
                } else {
                    // Ocultar botones si solo hay una imagen
                    const prevModalBtn = modal.querySelector('.modal-prev');
                    const nextModalBtn = modal.querySelector('.modal-next');
                    if (prevModalBtn) prevModalBtn.style.display = 'none';
                    if (nextModalBtn) nextModalBtn.style.display = 'none';
                }

                modal.style.display = 'block';
            });
        });
    }
}