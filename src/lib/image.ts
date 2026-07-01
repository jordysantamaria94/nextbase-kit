import imageCompression from "browser-image-compression";

export async function compressImage(
  file: File,
  maxWidthOrHeight = 1280,
  fileType = "image/webp",
) {
  const options = {
    maxSizeMB: 0.4, // Reducimos el peso objetivo a 0.4MB
    maxWidthOrHeight: maxWidthOrHeight, // Bajamos a 1280px (sigue siendo excelente resolución para ver detalles)
    useWebWorker: true,
    fileType: fileType,
    maxIteration: 5, // 🚀 LIMITA LOS CICLOS: Evita que la librería itere infinitamente y sature la RAM
    initialQuality: 0.5, // 🚀 CALIDAD INICIAL: Empieza comprimiendo al 50%, evitando picos de consumo
  };

  return await imageCompression(file, options);
}

export function generateName(file: File) {
  let nombreOriginal =
    file.name.substring(0, file.name.lastIndexOf(".")) || "foto";
  if (nombreOriginal === "image") {
    nombreOriginal = `captura_${Date.now()}`;
  } else {
    nombreOriginal = `${nombreOriginal}_${Math.floor(Math.random() * 1000)}`;
  }

  return nombreOriginal;
}
