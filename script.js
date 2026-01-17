// Variables globales
let scene, camera, renderer;
const canvas = document.getElementById('canvas3d');
let authToken = null;
let projects = [];
let editingProjectId = null;

// URL de la API (cambiar según el entorno)
const API_URL = 'http://localhost:3000/api';

// ==================== AUTENTICACIÓN ====================

// Verificar token al cargar la página
function checkAuthToken() {
    const token = localStorage.getItem('authToken');
    if (token) {
        authToken = token;
    }
}

// Abrir modal de login
function openLoginModal() {
    document.getElementById('loginModal').classList.add('active');
}

// Cerrar modal de login
function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('active');
    document.getElementById('loginError').classList.remove('show');
    document.getElementById('loginError').textContent = '';
}

// Manejar login
async function handleLogin() {
    try {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            showLoginError(data.message || 'Credenciales inválidas');
            return;
        }

        // Guardar token
        authToken = data.token;
        localStorage.setItem('authToken', data.token);

        // Cerrar modal y abrir admin
        closeLoginModal();
        openAdminPanel();

        // Limpiar formulario
        document.getElementById('loginForm').reset();
    } catch (error) {
        showLoginError('Error en la conexión. Verifica que el servidor está activo.');
        console.error('Error:', error);
    }
}

function showLoginError(message) {
    const errorElement = document.getElementById('loginError');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

// Logout
function logout() {
    authToken = null;
    localStorage.removeItem('authToken');
    closeAdminPanel();
    document.getElementById('projectForm').reset();
    editingProjectId = null;
    document.getElementById('formTitle').textContent = 'Crear Nuevo Proyecto';
    document.getElementById('submitBtn').textContent = 'Crear Proyecto';
    document.getElementById('cancelEditBtn').style.display = 'none';
}

// ==================== CARGA DE PROYECTOS ====================

// Cargar proyectos desde API
async function loadProjects() {
    try {
        const response = await fetch(`${API_URL}/projects`);
        if (response.ok) {
            projects = await response.json();
            renderProjects();
        }
    } catch (error) {
        console.error('Error cargando proyectos:', error);
        // Fallback a proyectos por defecto si no hay servidor
        loadDefaultProjects();
    }
}

function loadDefaultProjects() {
    projects = [
    ];
    renderProjects();
}

// ==================== RENDERIZACIÓN DE PROYECTOS ====================

// Renderizar tarjetas de proyectos
function renderProjects() {
    const container = document.getElementById('projectsContainer');
    container.innerHTML = '';

    projects.forEach(project => {
        const card = document.createElement('div');
        card.className = `project-card status-${project.status}`;
        card.onclick = () => openProjectModal(project.id);
        
        const techsHTML = project.techs.map(tech => `<span class="tech">${tech}</span>`).join('');
        
        card.innerHTML = `
            <div class="project-header">
                <span class="status-badge ${project.status}">${project.status === 'completado' ? '✓ Completado' : '⚙ En Proceso'}</span>
            </div>
            <div class="project-icon">${project.icon}</div>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-meta">
                ${techsHTML}
            </div>
        `;
        
        container.appendChild(card);
    });
}

// Abrir modal de proyecto
function openProjectModal(projectId) {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    document.getElementById('modalIcon').textContent = project.icon;
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalStatus').textContent = project.status === 'completado' ? '✓ Completado' : '⚙ En Proceso';
    document.getElementById('modalStatus').className = `modal-status ${project.status}`;
    document.getElementById('modalDescription').textContent = project.description;

    // Cargar galería
    const mainImage = document.getElementById('mainImage');
    const thumbnails = document.getElementById('galleryThumbnails');
    
    if (project.images && project.images.length > 0) {
        mainImage.src = project.images[0];
        thumbnails.innerHTML = '';
        
        project.images.forEach((img, index) => {
            const thumb = document.createElement('div');
            thumb.className = `gallery-thumbnail ${index === 0 ? 'active' : ''}`;
            thumb.onclick = () => {
                mainImage.src = img;
                document.querySelectorAll('.gallery-thumbnail').forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
            };
            thumb.innerHTML = `<img src="${img}" alt="Imagen ${index + 1}">`;
            thumbnails.appendChild(thumb);
        });
    }

    // Cargar tecnologías
    const techsHTML = project.techs.map(tech => `<span class="tech">${tech}</span>`).join('');
    document.getElementById('modalTechs').innerHTML = techsHTML;

    // Mostrar modal
    const modal = document.getElementById('projectModal');
    modal.classList.add('active');
}

// Cerrar modal de proyecto
function closeProjectModal() {
    document.getElementById('projectModal').classList.remove('active');
}


// ==================== PANEL ADMIN ====================

// Abrir panel de administrador
function openAdminPanel() {
    if (!authToken) {
        openLoginModal();
        return;
    }
    document.getElementById('admin-panel').style.display = 'block';
    renderAdminProjects();
}

// Cerrar panel de administrador
function closeAdminPanel() {
    document.getElementById('admin-panel').style.display = 'none';
}

// Renderizar proyectos en admin
function renderAdminProjects() {
    const list = document.getElementById('adminProjectsList');
    list.innerHTML = '';

    projects.forEach(project => {
        const item = document.createElement('div');
        item.className = 'admin-project-item';
        item.innerHTML = `
            <div class="admin-project-info">
                <h4>${project.icon} ${project.title}</h4>
                <p><strong>Estado:</strong> ${project.status === 'completado' ? '✓ Completado' : '⚙ En Proceso'}</p>
                <p><strong>Tecnologías:</strong> ${project.techs.join(', ')}</p>
                <p><strong>Imágenes:</strong> ${project.images ? project.images.length : 0}</p>
            </div>
            <div class="admin-project-actions">
                <button class="btn-edit" onclick="editProject(${project.id})">✏️ Editar</button>
                <button class="btn-delete" onclick="deleteProject(${project.id})">🗑️ Eliminar</button>
            </div>
        `;
        list.appendChild(item);
    });

    // Agregar botón de logout
    const logoutBtn = document.createElement('button');
    logoutBtn.className = 'btn-logout';
    logoutBtn.textContent = '🚪 Salir del Admin';
    logoutBtn.onclick = logout;
    list.appendChild(logoutBtn);
}

// Editar proyecto
function editProject(projectId) {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    // Rellenar formulario
    document.getElementById('projectTitle').value = project.title;
    document.getElementById('projectDescription').value = project.description;
    document.getElementById('projectIcon').value = project.icon;
    document.getElementById('projectStatus').value = project.status;
    document.getElementById('projectImages').value = project.images.join(', ');
    document.getElementById('projectTechs').value = project.techs.join(', ');

    // Cambiar UI a modo edición
    editingProjectId = projectId;
    document.getElementById('formTitle').textContent = '✏️ Editar Proyecto';
    document.getElementById('submitBtn').textContent = 'Actualizar Proyecto';
    document.getElementById('cancelEditBtn').style.display = 'block';

    // Scroll al formulario
    document.querySelector('.admin-form').scrollIntoView({ behavior: 'smooth' });
}

// Cancelar edición
function cancelEditProject() {
    editingProjectId = null;
    document.getElementById('projectForm').reset();
    document.getElementById('projectIcon').value = '🎨';
    document.getElementById('formTitle').textContent = 'Crear Nuevo Proyecto';
    document.getElementById('submitBtn').textContent = 'Crear Proyecto';
    document.getElementById('cancelEditBtn').style.display = 'none';
}

// Eliminar proyecto
async function deleteProject(projectId) {
    if (!confirm('¿Estás seguro de que deseas eliminar este proyecto?')) return;

    try {
        const response = await fetch(`${API_URL}/projects/${projectId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${authToken}`,
                'Content-Type': 'application/json'
            }
        });

        if (response.ok) {
            await loadProjects();
            renderAdminProjects();
            alert('Proyecto eliminado exitosamente');
        } else {
            alert('Error al eliminar el proyecto');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error al eliminar el proyecto');
    }
}

// Inicializar Three.js
function initThreeJS() {
    // Configurar escena
    scene = new THREE.Scene();
    scene.background = null;

    // Configurar cámara
    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.z = 5;

    // Configurar renderer
    renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Iluminación
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x00ff88, 1, 100);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0xff0055, 0.8, 100);
    pointLight2.position.set(-10, -10, 10);
    scene.add(pointLight2);

    // Crear objetos 3D
    createGeometries();

    // Manejar redimensionamiento
    window.addEventListener('resize', onWindowResize);

    // Iniciar animación
    animate();
}

// Crear geometrías 3D
function createGeometries() {
    // Cubo verde
    const geometry1 = new THREE.BoxGeometry(1, 1, 1);
    const material1 = new THREE.MeshStandardMaterial({
        color: 0x00ff88,
        metalness: 0.6,
        roughness: 0.3,
        emissive: 0x00aa55,
        emissiveIntensity: 0.3
    });
    const cube = new THREE.Mesh(geometry1, material1);
    cube.position.set(-3, 2, 0);
    cube.rotation.order = 'YXZ';
    cube.userData = { rotationSpeed: { x: 0.01, y: 0.02, z: 0.005 } };
    scene.add(cube);

    // Esfera roja
    const geometry2 = new THREE.IcosahedronGeometry(0.8, 4);
    const material2 = new THREE.MeshStandardMaterial({
        color: 0xff0055,
        metalness: 0.5,
        roughness: 0.4,
        emissive: 0xcc0044,
        emissiveIntensity: 0.3
    });
    const sphere = new THREE.Mesh(geometry2, material2);
    sphere.position.set(3, -1, 0);
    sphere.userData = { rotationSpeed: { x: -0.008, y: 0.015, z: 0.012 } };
    scene.add(sphere);

    // Cilindro verde
    const geometry3 = new THREE.CylinderGeometry(0.6, 0.6, 1.5, 32);
    const material3 = new THREE.MeshStandardMaterial({
        color: 0x00cc66,
        metalness: 0.4,
        roughness: 0.5,
        emissive: 0x009944,
        emissiveIntensity: 0.2
    });
    const cylinder = new THREE.Mesh(geometry3, material3);
    cylinder.position.set(0, 3, -2);
    cylinder.userData = { rotationSpeed: { x: 0.005, y: 0.01, z: -0.015 } };
    scene.add(cylinder);

    // Donut rojo
    const geometry4 = new THREE.TorusGeometry(0.8, 0.3, 16, 100);
    const material4 = new THREE.MeshStandardMaterial({
        color: 0xff3366,
        metalness: 0.7,
        roughness: 0.2,
        emissive: 0xff1144,
        emissiveIntensity: 0.4
    });
    const torus = new THREE.Mesh(geometry4, material4);
    torus.position.set(-2, -2, 1);
    torus.userData = { rotationSpeed: { x: 0.012, y: -0.008, z: 0.01 } };
    scene.add(torus);

    // Octaedro verde
    const geometry5 = new THREE.OctahedronGeometry(0.9, 3);
    const material5 = new THREE.MeshStandardMaterial({
        color: 0x00ff88,
        metalness: 0.6,
        roughness: 0.3,
        emissive: 0x00bb66,
        emissiveIntensity: 0.35
    });
    const octahedron = new THREE.Mesh(geometry5, material5);
    octahedron.position.set(2, 2, -1);
    octahedron.userData = { rotationSpeed: { x: -0.015, y: 0.01, z: 0.008 } };
    scene.add(octahedron);

    // Partículas flotantes
    createParticles();
}

// Crear partículas
function createParticles() {
    const particleCount = 100;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 20;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

        // Colores aleatorios: verde o rojo
        if (Math.random() > 0.5) {
            colors[i * 3] = 0; // R
            colors[i * 3 + 1] = 1; // G
            colors[i * 3 + 2] = 0.5; // B (verde)
        } else {
            colors[i * 3] = 1; // R
            colors[i * 3 + 1] = 0; // G
            colors[i * 3 + 2] = 0.33; // B (rojo)
        }
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
        size: 0.05,
        vertexColors: true,
        sizeAttenuation: true
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);
}

// Animar objetos
function animate() {
    requestAnimationFrame(animate);

    // Rotar objetos
    scene.children.forEach(object => {
        if (object.userData.rotationSpeed) {
            object.rotation.x += object.userData.rotationSpeed.x;
            object.rotation.y += object.userData.rotationSpeed.y;
            object.rotation.z += object.userData.rotationSpeed.z;
        }
    });

    renderer.render(scene, camera);
}

// Manejar redimensionamiento
function onWindowResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
}

// Función para desplazar a proyectos
function scrollToProjects() {
    const projectsSection = document.getElementById('proyectos');
    projectsSection.scrollIntoView({ behavior: 'smooth' });
}

// ==================== INICIALIZACIÓN ====================

document.addEventListener('DOMContentLoaded', function() {
    // Cargar proyectos
    checkAuthToken();
    loadProjects();

    // Botón admin
    const adminBtn = document.getElementById('admin-btn');
    if (adminBtn) {
        adminBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openAdminPanel();
        });
    }

    // Cerrar modales al hacer clic fuera
    const projectModal = document.getElementById('projectModal');
    if (projectModal) {
        projectModal.addEventListener('click', function(e) {
            if (e.target === projectModal) {
                closeProjectModal();
            }
        });
    }

    const loginModal = document.getElementById('loginModal');
    if (loginModal) {
        loginModal.addEventListener('click', function(e) {
            if (e.target === loginModal) {
                closeLoginModal();
            }
        });
    }

    // Formulario de login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            await handleLogin();
        });
    }

    // Formulario de proyectos
    const projectForm = document.getElementById('projectForm');
    if (projectForm) {
        projectForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            await submitProjectForm();
        });
    }

    // Inicializar Three.js
    initThreeJS();

    // Añadir efecto de desplazamiento suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Efecto de parallax
    window.addEventListener('mousemove', (e) => {
        const mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        const mouseY = (e.clientY / window.innerHeight) * 2 - 1;

        scene.children.forEach(object => {
            if (object.userData.rotationSpeed) {
                object.position.x += (mouseX * 0.001) * (1 + Math.random());
                object.position.y += (mouseY * 0.001) * (1 + Math.random());
            }
        });
    });
});

// ==================== FORMULARIO DE PROYECTOS ====================

// Enviar formulario de proyecto
async function submitProjectForm() {
    try {
        const projectData = {
            title: document.getElementById('projectTitle').value,
            description: document.getElementById('projectDescription').value,
            icon: document.getElementById('projectIcon').value || '🎨',
            status: document.getElementById('projectStatus').value,
            images: document.getElementById('projectImages').value
                .split(',')
                .map(img => img.trim())
                .filter(img => img),
            techs: document.getElementById('projectTechs').value
                .split(',')
                .map(tech => tech.trim())
                .filter(tech => tech)
        };

        let response;

        if (editingProjectId) {
            // Actualizar proyecto
            response = await fetch(`${API_URL}/projects/${editingProjectId}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${authToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(projectData)
            });
        } else {
            // Crear proyecto
            response = await fetch(`${API_URL}/projects`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${authToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(projectData)
            });
        }

        const data = await response.json();

        if (response.ok) {
            await loadProjects();
            renderAdminProjects();
            
            // Limpiar formulario
            document.getElementById('projectForm').reset();
            document.getElementById('projectIcon').value = '🎨';
            editingProjectId = null;
            document.getElementById('formTitle').textContent = 'Crear Nuevo Proyecto';
            document.getElementById('submitBtn').textContent = 'Crear Proyecto';
            document.getElementById('cancelEditBtn').style.display = 'none';
            
            const message = editingProjectId ? '¡Proyecto actualizado exitosamente!' : '¡Proyecto creado exitosamente!';
            alert(message);
        } else {
            alert(data.message || 'Error al guardar el proyecto');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error al guardar el proyecto. Verifica que el servidor está activo.');
    }
}
