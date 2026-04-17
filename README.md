# Chau "For You" — Extensión de Chrome para X.com

Una extensión minimalista que elimina la pestaña **"Para Ti"** (For You) de X.com, devolviéndote el control sobre lo que ves.

---

## Por qué existe esto

La pestaña **"Para Ti"** de X.com es el corazón del algoritmo de recomendaciones de la plataforma. Está diseñada para maximizar el tiempo que pasás en la app, y para lograrlo, prioriza contenido que genera reacciones fuertes: indignación, miedo, controversia, conflicto.

El resultado es un feed que, aunque se siente "relevante", está sistemáticamente sesgado hacia lo que te engancha emocionalmente, no hacia lo que te hace bien. Con el tiempo, esto puede:

- Aumentar los niveles de ansiedad y estrés.
- Distorsionar tu percepción de la realidad (el mundo parece más violento y polarizado de lo que es).
- Crear hábitos de consumo compulsivo difíciles de romper.
- Reducir la capacidad de atención y tolerancia al aburrimiento.

Esta extensión no bloquea X.com ni te pide que te vayas. Solo elimina esa pestaña y te redirige al feed **"Siguiendo"**, donde ves exclusivamente a las personas que elegiste seguir, en orden cronológico, sin manipulación algorítmica.

---

## Cómo funciona

- Detecta la pestaña "Para Ti" por su texto (compatible con múltiples idiomas: español, inglés, alemán, japonés, árabe, y más).
- La oculta del DOM sin romper el resto de la interfaz.
- Usa un `MutationObserver` para sobrevivir a la navegación interna de X.com (es una SPA, recarga el DOM constantemente).
- No usa selectores de clases CSS (X.com los cambia frecuentemente), lo que lo hace resiliente a actualizaciones.

---

## Cómo instalarla en Chrome

> No está en la Chrome Web Store. Se instala en modo desarrollador en segundos.

1. Descargá o cloná este repositorio en tu computadora.
2. Abrí Chrome y andá a `chrome://extensions/`.
3. Activá el switch **"Modo desarrollador"** (arriba a la derecha).
4. Hacé clic en **"Cargar descomprimida"**.
5. Seleccioná la carpeta `x-for-you-remover` (la que contiene `manifest.json`).
6. La extensión queda instalada. Entrá a [x.com](https://x.com) y la pestaña "Para Ti" ya no va a aparecer.

---

## Desinstalar

En `chrome://extensions/`, encontrá la extensión y hacé clic en **"Quitar"**.
