export function isImageFile(file: File) {
  return file.type.startsWith("image/");
}

type ImageUploadOptions = {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
  outputType?: "image/webp" | "image/jpeg";
  maxChars?: number;
  minQuality?: number;
};

const defaultOptions: Required<ImageUploadOptions> = {
  maxWidth: 1600,
  maxHeight: 1600,
  quality: 0.78,
  outputType: "image/webp",
  maxChars: 450_000,
  minQuality: 0.45,
};

function loadImage(file: File) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    const objectUrl = URL.createObjectURL(file);

    image.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(image);
    };

    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error(`Unable to decode ${file.name}`));
    };

    image.src = objectUrl;
  });
}

function getScaledSize(width: number, height: number, maxWidth: number, maxHeight: number) {
  const ratio = Math.min(maxWidth / width, maxHeight / height, 1);
  return {
    width: Math.max(1, Math.round(width * ratio)),
    height: Math.max(1, Math.round(height * ratio)),
  };
}

function drawAndExport(
  image: HTMLImageElement,
  width: number,
  height: number,
  outputType: "image/webp" | "image/jpeg",
  quality: number,
) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Canvas is not available in this browser.");
  }

  context.drawImage(image, 0, 0, width, height);
  return canvas.toDataURL(outputType, quality);
}

async function readRawDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(new Error(`Unable to read ${file.name}`));
    reader.readAsDataURL(file);
  });
}

export async function fileToDataUrl(file: File, options: ImageUploadOptions = {}) {
  const settings = { ...defaultOptions, ...options };

  try {
    const image = await loadImage(file);
    const scaled = getScaledSize(
      image.naturalWidth,
      image.naturalHeight,
      settings.maxWidth,
      settings.maxHeight,
    );

    let width = scaled.width;
    let height = scaled.height;
    let quality = settings.quality;
    let dataUrl = drawAndExport(image, width, height, settings.outputType, quality);

    for (let attempt = 0; attempt < 8 && dataUrl.length > settings.maxChars; attempt += 1) {
      quality = Math.max(settings.minQuality, quality - 0.08);
      width = Math.max(320, Math.round(width * 0.88));
      height = Math.max(320, Math.round(height * 0.88));
      dataUrl = drawAndExport(image, width, height, settings.outputType, quality);
    }

    return dataUrl;
  } catch {
    return readRawDataUrl(file);
  }
}

export async function filesToDataUrls(files: File[], options: ImageUploadOptions = {}) {
  return Promise.all(files.map((file) => fileToDataUrl(file, options)));
}
