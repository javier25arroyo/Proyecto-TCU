// Lógica JS para el panel de propuestas TCU — versión mejorada UX/Accesibilidad
(function () {
    const proposalsData = {
        prop1: {
            title: "Propuesta 1: Sitio Web Parroquial con Asistente Digital Integrado",
            objective: "Diseñar, desarrollar e implementar un sitio web moderno y autoadministrable para la parroquia, que centralice toda la información relevante e integre un asistente digital (chatbot) para responder preguntas frecuentes de manera automática, mejorando la comunicación con la comunidad.",
            justification: "Una presencia digital consolidada es vital para cualquier organización hoy en día. Este proyecto no solo ofrece una 'puerta de entrada' digital para nuevos feligreses, sino que también optimiza la comunicación con la comunidad actual. El chatbot reducirá la carga de trabajo de personal administrativo o voluntario, ofreciendo respuestas instantáneas 24/7 sobre horarios, requisitos para sacramentos y eventos.",
            phases: [
                { name: "Fase 1: Diseño y Planificación", hours: 45, activities: ["Levantamiento de Requisitos", "Diseño Visual y de Experiencia (UI/UX)", "Planificación del Asistente Digital", "Selección de Tecnología"], deliverables: ["Documento de requisitos", "Diseño visual del sitio web", "Flujo de conversación y guion del chatbot"] },
                { name: "Fase 2: Desarrollo e Implementación", hours: 80, activities: ["Desarrollo del Sitio Web", "Configuración del Asistente Digital (Chatbot)", "Optimización y Pruebas"], deliverables: ["Sitio web funcional en un servidor de prueba", "Chatbot integrado y operativo"] },
                { name: "Fase 3: Capacitación y Lanzamiento", hours: 25, activities: ["Capacitación", "Lanzamiento", "Documentación"], deliverables: ["Sesión de capacitación realizada", "Sitio web público y en línea", "Manuales de administración"] }
            ]
        },
        prop2: {
            title: "Propuesta 2: Sistema de Gestión para Grupos Parroquiales",
            objective: "Desarrollar e implementar un sistema web centralizado que permita a los coordinadores de los diferentes grupos pastorales gestionar la información de sus miembros, planificar actividades y mejorar la comunicación interna, optimizando la organización comunitaria.",
            justification: "A medida que una comunidad parroquial crece, la gestión de sus diversos grupos (catequesis, pastoral juvenil, etc.) puede volverse compleja y descentralizada. Este sistema busca proporcionar una herramienta tecnológica que facilite la labor de los coordinadores voluntarios, asegure la continuidad de la información y promueva una mejor sinergia entre los grupos.",
            phases: [
                { name: "Fase 1: Análisis y Diseño", hours: 40, activities: ["Entrevistas con Coordinadores", "Definición de Módulos", "Diseño de la Base de Datos y Prototipado"], deliverables: ["Documento de requerimientos funcionales", "Diseño de la base de datos", "Prototipos de las interfaces del sistema"] },
                { name: "Fase 2: Desarrollo y Pruebas", hours: 85, activities: ["Programación del Sistema (Back-end y Front-end)", "Implementación de Seguridad", "Pruebas Unitarias y de Integración"], deliverables: ["Primera versión funcional del sistema", "Implementación de roles y permisos de usuario"] },
                { name: "Fase 3: Piloto y Entrega", hours: 25, activities: ["Prueba Piloto", "Capacitación General", "Entrega Final y Documentación"], deliverables: ["Informe de la prueba piloto", "Sesión de capacitación realizada", "Sistema en producción y manual de usuario final"] }
            ]
        },
        prop3: {
            title: "Propuesta 3: Proyecto 'Semillero Digital': Formación de Líderes Voluntarios",
            objective: "Capacitar a un grupo de jóvenes líderes de la parroquia en habilidades pedagógicas y técnicas básicas, para que puedan dar continuidad al proyecto de alfabetización digital y ofrecer soporte tecnológico a la comunidad una vez finalizado el TCU.",
            justification: "Uno de los mayores desafíos de los proyectos comunitarios es su sostenibilidad. Este proyecto invierte en la juventud de la parroquia, empoderándolos para que se conviertan en los futuros mentores tecnológicos de su propia comunidad, asegurando que el conocimiento y la ayuda perduren en el tiempo.",
            phases: [
                { name: "Fase 1: Reclutamiento y Planificación", hours: 30, activities: ["Convocatoria y Selección", "Diseño del Programa 'Formador de Formadores'"], deliverables: ["Convocatoria del programa", "Lista de jóvenes seleccionados", "Plan de estudios del programa"] },
                { name: "Fase 2: Capacitación y Práctica", hours: 90, activities: ["Talleres de Formación", "Rol de Asistentes en talleres para adultos", "Co-liderazgo de Sesiones"], deliverables: ["Evidencia de los talleres de formación", "Bitácora de participación de los jóvenes"] },
                { name: "Fase 3: Transición y Empoderamiento", hours: 30, activities: ["Planificación a Futuro", "Creación de un Banco de Recursos", "Acto de Reconocimiento"], deliverables: ["Plan de trabajo post-TCU", "Banco de recursos digitales", "Certificados de reconocimiento"] }
            ]
        }
    };

    let currentChart = null;
    const contentContainer = document.getElementById('proposal-content');
    const navButtons = Array.from(document.querySelectorAll('.nav-button'));

    function prefersReducedMotion() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function createChart(proposalKey) {
        const proposal = proposalsData[proposalKey];
        const canvas = document.getElementById('hoursChart');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        if (currentChart) {
            currentChart.destroy();
        }

        currentChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: proposal.phases.map(p => p.name),
                datasets: [{
                    label: 'Distribución de Horas',
                    data: proposal.phases.map(p => p.hours),
                    backgroundColor: ['#A87C7C', '#DECBB7', '#8D7B68'],
                    borderColor: '#ffffff',
                    borderWidth: 4,
                    hoverOffset: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '60%',
                animation: prefersReducedMotion() ? false : { duration: 700 },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 12,
                            boxWidth: 12,
                            font: { size: 13, family: "'Inter', sans-serif" }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                let label = context.label || '';
                                if (label) label += ': ';
                                if (context.parsed !== null) label += context.parsed + ' horas';
                                return label;
                            }
                        },
                        backgroundColor: '#4a4a4a',
                        titleFont: { size: 15 },
                        bodyFont: { size: 13 },
                        padding: 10,
                        cornerRadius: 6
                    }
                }
            }
        });
    }

    function renderProposal(proposalKey) {
        const proposal = proposalsData[proposalKey];
        // build phases
        let phasesHtml = proposal.phases.map((phase, index) => `
            <div class="phase-card bg-gray-50 rounded-lg p-4 cursor-pointer" role="button" tabindex="0" data-phase-index="${index}" aria-expanded="false" aria-controls="details-${index}">
                <div class="flex justify-between items-center">
                    <div>
                        <h4 class="font-bold text-lg text-[#65451F]">${phase.name}</h4>
                        <p class="text-sm text-gray-500">${phase.hours} horas estimadas</p>
                    </div>
                    <span class="chev text-2xl text-gray-400 transform transition-transform duration-300">&#9662;</span>
                </div>
                <div class="phase-details mt-4 pt-4 border-t border-gray-200" id="details-${index}" aria-hidden="true">
                    <div class="grid md:grid-cols-2 gap-4">
                        <div>
                            <h5 class="font-semibold mb-2">Actividades Clave:</h5>
                            <ul class="list-disc list-inside text-gray-600 space-y-1">
                                ${phase.activities.map(act => `<li>${act}</li>`).join('')}
                            </ul>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-2">Entregables:</h5>
                            <ul class="list-disc list-inside text-gray-600 space-y-1">
                                ${phase.deliverables.map(del => `<li>${del}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        contentContainer.innerHTML = `
            <div class="grid lg:grid-cols-5 gap-8">
                <div class="lg:col-span-3">
                    <h2 class="text-2xl font-bold text-gray-800 mb-2">${proposal.title}</h2>
                    <div class="space-y-4 text-gray-700">
                        <div>
                            <h3 class="font-semibold text-lg mb-1 text-[#8d7b68]">🎯 Objetivo General</h3>
                            <p>${proposal.objective}</p>
                        </div>
                        <div>
                            <h3 class="font-semibold text-lg mb-1 text-[#8d7b68]">💡 Justificación</h3>
                            <p>${proposal.justification}</p>
                        </div>
                    </div>
                </div>
                <div class="lg:col-span-2 flex flex-col items-center justify-center">
                     <h3 class="font-semibold text-lg mb-2 text-center text-[#8d7b68]">Distribución de 150 Horas</h3>
                    <div class="chart-container">
                        <canvas id="hoursChart" role="img" aria-label="Gráfico de distribución de horas"></canvas>
                    </div>
                </div>
            </div>
            <div class="mt-8 pt-6 border-t">
                 <h3 class="font-semibold text-xl mb-4 text-center text-[#8d7b68]">Detalles del Proyecto (haz clic o presiona Enter para expandir)</h3>
                <div class="space-y-4">
                    ${phasesHtml}
                </div>
            </div>
        `;

        // create chart
        createChart(proposalKey);

        // phase card interactions: click & keyboard
        document.querySelectorAll('.phase-card').forEach(card => {
            const index = card.getAttribute('data-phase-index');
            const details = document.getElementById(`details-${index}`);
            const icon = card.querySelector('.chev');

            function closeOthers() {
                document.querySelectorAll('.phase-details').forEach(d => {
                    if (d !== details) {
                        d.classList.remove('open');
                        d.setAttribute('aria-hidden', 'true');
                        const parent = d.parentElement;
                        if (parent) parent.setAttribute('aria-expanded', 'false');
                        const ch = parent.querySelector('.chev');
                        if (ch) ch.style.transform = 'rotate(0deg)';
                    }
                });
            }

            card.addEventListener('click', () => {
                closeOthers();
                const isOpen = details.classList.toggle('open');
                details.setAttribute('aria-hidden', String(!isOpen));
                card.setAttribute('aria-expanded', String(isOpen));
                icon.style.transform = isOpen ? 'rotate(180deg)' : 'rotate(0deg)';
            });

            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    card.click();
                }
            });
        });

        // small UX: focus first phase for keyboard users
        const firstCard = document.querySelector('.phase-card');
        if (firstCard) firstCard.setAttribute('tabindex', '0');
    }

    function setActiveNav(button) {
        navButtons.forEach(btn => {
            btn.classList.remove('active');
            btn.setAttribute('aria-pressed', 'false');
            btn.setAttribute('tabindex', '-1');
        });
        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');
        button.setAttribute('tabindex', '0');
    }

    // attach nav events
    navButtons.forEach(button => {
        // init accessibility
        button.setAttribute('role', 'tab');
        button.setAttribute('aria-controls', 'proposal-content');
        button.setAttribute('tabindex', button.classList.contains('active') ? '0' : '-1');
        button.setAttribute('aria-pressed', button.classList.contains('active') ? 'true' : 'false');

        button.addEventListener('click', () => {
            setActiveNav(button);
            const proposalKey = button.id.replace('btn-', '');
            renderProposal(proposalKey);
            // smooth focus
            document.getElementById('proposal-content').focus({ preventScroll: true });
        });

        button.addEventListener('keydown', (e) => {
            const idx = navButtons.indexOf(button);
            if (e.key === 'ArrowRight') {
                const next = navButtons[(idx + 1) % navButtons.length];
                next.focus();
                next.click();
            } else if (e.key === 'ArrowLeft') {
                const prev = navButtons[(idx - 1 + navButtons.length) % navButtons.length];
                prev.focus();
                prev.click();
            }
        });
    });

    // keyboard shortcuts: 1/2/3 to switch proposals
    document.addEventListener('keydown', (e) => {
        if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable)) return;
        if (e.key === '1') navButtons[0]?.click();
        if (e.key === '2') navButtons[1]?.click();
        if (e.key === '3') navButtons[2]?.click();
    });

    // initial render
    document.addEventListener('DOMContentLoaded', () => {
        // ensure first active button exists
        const activeBtn = navButtons.find(b => b.classList.contains('active')) || navButtons[0];
        if (activeBtn) setActiveNav(activeBtn);
        const key = (activeBtn && activeBtn.id) ? activeBtn.id.replace('btn-', '') : 'prop1';
        renderProposal(key);
    });

})();
