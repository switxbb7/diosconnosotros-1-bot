import express from "express";
import bodyParser from "body-parser";
import fetch from "node-fetch";

const app = express();
app.use(bodyParser.json());

const DISCORD_WEBHOOK_URL = "https://canary.discord.com/api/webhooks/1433386825845702677/y7AxluJdnzHYAhFJZeARtDd96omKlVpl9Mh-utWZMnaDKmURmOSzbY9SxHbM7fQvdrXc"; // Reemplazá por tu webhook real

app.post("/postulacion", async (req, res) => {
  const { nombre, edad, pais, discord, motivo } = req.body;
  console.log("📩 Postulación recibida:", req.body);

  const mensaje = {
    embeds: [
      {
        title: "📥 Nueva Postulación Recibida",
        color: 3447003,
        fields: [
          { name: "👤 Nombre", value: nombre, inline: true },
          { name: "🎂 Edad", value: edad, inline: true },
          { name: "🌍 País", value: pais, inline: true },
          { name: "💬 Usuario Discord", value: discord, inline: true },
          { name: "📝 Motivo", value: motivo }
        ],
        footer: { text: "DiosConNosotros #1" },
        timestamp: new Date()
      }
    ]
  };

  try {
    await fetch(DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(mensaje)
    });
    res.sendStatus(200);
  } catch (error) {
    console.error("❌ Error al enviar a Discord:", error);
    res.sendStatus(500);
  }
});

app.get("/", (req, res) => {
  res.send("✅ Servidor activo y esperando postulaciones...");
});

app.listen(3000, () => console.log("🚀 Servidor corriendo en puerto 3000"))

const express = require("express");
const app = express();

app.use(express.json());

// Ruta para probar que el servidor responde
app.get("/salud", (req, res) => {
  res.send("Bot activo y funcionando ✅");
});

app.listen(3000, () => console.log("Servidor activo en el puerto 3000"));