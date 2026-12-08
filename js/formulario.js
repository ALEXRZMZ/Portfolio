"use strict"

// Formulario de contacto: Web3Forms reenvía el mensaje a mi correo sin salir de la página (hecho con IA, Claude)
; (() => {
    // Constantes: formulario, botón, mensaje de estado y textos
    const contactForm = document.querySelector(".Form-form")
    const submitButton = contactForm.querySelector(".Form-submit")
    const formStatus = contactForm.querySelector(".Form-status")
    const contactEmail = "alexrmgraphics@gmail.com"
    const sendingText = "Enviando tu mensaje…"
    const sentText = "Mensaje enviado. Te respondo en menos de 24 h."
    const errorText = "No se ha podido enviar tu mensaje. Lo que has escrito sigue aquí: inténtalo de nuevo o escríbeme a "
    let isSending = false

    // Funciones
    // Escribe el estado junto al botón; si algo falla, añade mi email como enlace
    const showStatus = (text, withEmail) => {
        formStatus.textContent = text
        if (withEmail) {
            const emailLink = document.createElement("a")
            emailLink.className = "Form-status-link"
            emailLink.href = `mailto:${contactEmail}`
            emailLink.textContent = contactEmail
            formStatus.append(emailLink, ".")
        }
    }

    // Envía los datos a Web3Forms; si se pulsa otra vez mientras se envía, no hace nada
    const submitFormHandler = async (event) => {
        event.preventDefault()
        if (isSending) return
        isSending = true
        // aria-disabled en vez de disabled: el botón no pierde el foco del teclado
        submitButton.setAttribute("aria-disabled", "true")
        showStatus(sendingText, false)
        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify(Object.fromEntries(new FormData(contactForm)))
            })
            const result = await response.json()
            if (!response.ok || !result.success) throw new Error("Web3Forms no ha aceptado el mensaje")
            contactForm.reset()
            showStatus(sentText, false)
        } catch {
            showStatus(errorText, true)
        } finally {
            isSending = false
            submitButton.removeAttribute("aria-disabled")
        }
    }

    // Asignaciones: el navegador revisa antes los campos obligatorios; el evento solo llega con el formulario válido
    contactForm.addEventListener("submit", submitFormHandler)
})()
