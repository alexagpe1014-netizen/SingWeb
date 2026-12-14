import {
    HandLandmarker,
    FilesetResolver
} from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs";

const camara = document.querySelector("#camara");
const estado = document.querySelector("#estado-camara");

let detector = null;
let manosActivas = false;

async function iniciarDeteccion() {
    try {
        estado.textContent = "Cargando inteligencia artificial...";

        const vision = await FilesetResolver.forVisionTasks(
            "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm"
        );

        detector = await HandLandmarker.createFromOptions(vision, {
            baseOptions: {
                modelAssetPath:
                    "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
                delegate: "GPU"
            },
            runningMode: "VIDEO",
            numHands: 2
        });

        manosActivas = true;
        estado.textContent = "IA activada. Coloca tus manos frente a la cámara.";

        detectarManos();

    } catch (error) {
        console.error(error);
        estado.textContent = "No se pudo cargar la IA. Revisa tu conexión.";
    }
}

function detectarManos() {
    if (!manosActivas || !detector || camara.readyState < 2) {
        requestAnimationFrame(detectarManos);
        return;
    }

    const resultado = detector.detectForVideo(
        camara,
        performance.now()
    );

    if (resultado.landmarks.length > 0) {
        estado.textContent =
            "¡Manos detectadas! " +
            resultado.landmarks.length +
            " mano(s) encontrada(s).";
    } else {
        estado.textContent = "Buscando manos...";
    }

    requestAnimationFrame(detectarManos);
}

const botonIniciar = document.querySelector("#iniciar-camara");

botonIniciar.addEventListener("click", iniciarDeteccion);

