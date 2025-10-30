import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

// 🔹 Ruta para confirmar que el servidor funciona
app.get("/", (req, res) => {
  res.send("Servidor activo para DiosConNosotros ✅");
});

// 🔹 Ruta para recibir postulaciones desde CodePen
app.post("/postulacion", async (req, res) => {
  const { nombre, edad, pais, discord, motivo } = req.body;

  // 📤 Aquí va el webhook de Discord (no lo pongas público)
  const webhookURL = "https://canary.discord.com/api/webhooks/1433386825845702677/y7AxluJdnzHYAhFJZeARtDd96omKlVpl9Mh-utWZMnaDKmURmOSzbY9SxHbM7fQvdrXc";

  const mensaje = {
    embeds: [
      {
        title: "📩 Nueva Postulación Recibida",
        color: 3447003,
        fields: [
          { name: "👤 Nombre", value: nombre, inline: true },
          { name: "🎂 Edad", value: edad, inline: true },
          { name: "🌎 País", value: pais, inline: true },
          { name: "💬 Discord", value: discord, inline: true },
          { name: "📝 Motivo", value: motivo },
        ],
        footer: { text: "DiosConNosotros #1" },
        timestamp: new Date(),
      },
    ],
  };

  try {
    await fetch(webhookURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(mensaje),
    });
    res.status(200).send("Postulación enviada a Discord ✅");
  } catch (error) {
    console.error("Error al enviar:", error);
    res.status(500).send("Error al enviar postulación ❌");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor escuchando en puerto ${PORT}`));