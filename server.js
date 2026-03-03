import express from "express";
import OpenAI from "openai";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/chat", async (req, res) => {

  const { pregunta, catalogo } = req.body;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Responde únicamente con base en el catálogo proporcionado. Si no existe la cuenta, di que no está registrada."
        },
        {
          role: "user",
          content: `Catálogo:\n${catalogo}\n\nPregunta:\n${pregunta}`
        }
      ]
    });

    res.send(response.choices[0].message.content);

  } catch (error) {
    res.status(500).send("Error en el servidor");
  }

});

app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});
