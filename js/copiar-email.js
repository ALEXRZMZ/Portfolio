"use strict"

// Botón para copiar el email al portapapeles (hecho con IA, Claude)
; (() => {
    // Constantes: botones de copiar y tiempo que dura el aviso
    const copyButtons = document.querySelectorAll("[data-email]")
    const resetDelay = 2000

    // Funciones: copia el email y avisa en el propio botón; a los 2 s vuelve a "Copiar"
    const addCopyHandler = (button) => {
        let resetTimer

        const copyEmailHandler = async () => {
            clearTimeout(resetTimer)
            try {
                await navigator.clipboard.writeText(button.dataset.email)
                button.textContent = "¡Copiado!"
                button.classList.add("is-copied")
            } catch {
                // Sin permiso o sin portapapeles: el email sigue visible para copiarlo a mano
                button.textContent = "No se pudo copiar"
            }
            resetTimer = setTimeout(() => {
                button.textContent = "Copiar"
                button.classList.remove("is-copied")
            }, resetDelay)
        }

        button.addEventListener("click", copyEmailHandler)
    }

    // Asignaciones: un evento por cada botón
    copyButtons.forEach(addCopyHandler)
})()
