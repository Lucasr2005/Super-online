import axios from "axios";

const BASE_URL = process.env.IMAGES_STORAGE;

if (!BASE_URL) {
  throw new Error("IMAGES_STORAGE no está definido en las variables de entorno");
}

export function getImageUrl(path) {
  return `${BASE_URL}/${path}`;
}

export async function fetchImage(path) {
  const url = getImageUrl(path);
  const response = await axios.get(url, {
    responseType: "arraybuffer",
    validateStatus: (status) => status === 200 || status === 404,
  });
  return response;
}
