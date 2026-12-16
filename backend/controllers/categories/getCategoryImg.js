import { fetchImage } from "../../services/imageService.js";

export async function getCategoryImg(req, res) {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: "Datos incompletos" });
    }
    try {
        const path = `categories/${id}.png`;
        const response = await fetchImage(path);

        if (response.status === 404) {
            return res.status(404).json({ message: "Imagen no encontrada" });
        }

        res.set("Content-Type", response.headers["content-type"] || "image/webp");
        res.set("Cache-Control", "public, max-age=31536000, immutable");
        return res.status(200).send(response.data);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Ha ocurrido un error al obtener la imagen" });
    }
}