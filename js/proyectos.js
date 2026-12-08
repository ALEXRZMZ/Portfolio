"use strict"

    ; (() => {
        // Constantes: elementos del filtro
        const filterButtons = document.querySelectorAll(".Projects-btn")
        const projectsCards = document.querySelectorAll(".Projects-Card")
        const projectsGrid = document.querySelector(".Projects-grid")
        // Contador de proyectos y preferencia de movimiento reducido (hecho con IA, Claude)
        const projectsCount = document.querySelector(".Projects-span")
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

        // Variables: filtro seleccionado
        let activeFilter = "todos"

        // Funciones: muestra solo las tarjetas del filtro elegido y actualiza el contador (contador hecho con IA, Claude)
        const showFilteredProjects = () => {
            let visibleCount = 0

            projectsCards.forEach((card) => {
                const isVisible = activeFilter === "todos" || card.dataset.category === activeFilter
                card.classList.toggle("is-hidden", !isVisible)
                if (isVisible) visibleCount++
            })
            projectsGrid.classList.toggle("is-filtered", activeFilter !== "todos")
            projectsCount.textContent = `${visibleCount} ${visibleCount === 1 ? "proyecto" : "proyectos"}`
        }

        const filterProjectsHandler = (event) => {
            const clickedButton = event.currentTarget
            activeFilter = clickedButton.dataset.filter

            filterButtons.forEach((button) => {
                button.classList.toggle("is-active", button === clickedButton)
                // aria-pressed: el lector de pantalla sabe qué botón está activo (hecho con IA, Claude)
                button.setAttribute("aria-pressed", button === clickedButton)
            })

            // Las tarjetas se recolocan con una transición si el navegador la admite y no se ha pedido reducir el movimiento (hecho con IA, Claude)
            if (document.startViewTransition && !reduceMotion.matches) {
                document.startViewTransition(showFilteredProjects)
            } else {
                showFilteredProjects()
            }
        }

        // Asignaciones: un evento por cada botón
        filterButtons.forEach((button) => {
            button.addEventListener("click", filterProjectsHandler)
        })
    })()
