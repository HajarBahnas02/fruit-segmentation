// 🍓 Fruits flottants
const fruitImages = ['🍎', '🍌', '🍇', '🍓', '🍒', '🍉', '🍍', '🥝', '🍑', '🍊'];
const container = document.querySelector('.background');

function createFruit() {
  const fruit = document.createElement('div');
  fruit.classList.add('fruit');
  fruit.textContent = fruitImages[Math.floor(Math.random() * fruitImages.length)];
  fruit.style.position = 'absolute';
  fruit.style.left = Math.random() * 100 + 'vw';
  fruit.style.bottom = '-50px';
  fruit.style.fontSize = (20 + Math.random() * 30) + 'px';
  fruit.style.animation = `float ${5 + Math.random() * 10}s linear infinite`;
  container.appendChild(fruit);
  setTimeout(() => fruit.remove(), 15000);
}

setInterval(createFruit, 500);
 // 🚀 Analyse Roboflow (sans rectangle)
    const classNames = ['Apple', 'Banana', 'Cherry', 'Cucumber', 'Grapes', 'Kiwi', 'Lemon', 'Mango', 'Orange', 'Pinapple', 'Tomato', 'Watermelon'];
    let selectedFile = null;

    document.getElementById("imageUpload").addEventListener("change", function () {
      selectedFile = this.files[0];
      document.getElementById("errorBox").textContent = "";
      if (selectedFile) {
        document.getElementById("preview").src = URL.createObjectURL(selectedFile);
      }
    });

    document.getElementById("analyzeBtn").addEventListener("click", async function () {
      const errorBox = document.getElementById("errorBox");
      const preview = document.getElementById("preview");
      const resultsBox = document.getElementById("resultsBox");

      errorBox.textContent = "";
      resultsBox.innerHTML = "";

      if (!selectedFile) {
        errorBox.textContent = "❌ Veuillez d'abord sélectionner une image.";
        return;
      }

      const reader = new FileReader();
      reader.onloadend = async function () {
        const base64String = reader.result.split(',')[1];
try {
  const response = await axios.post(
    'https://detect.roboflow.com/segmentationfruits_projet_final/1?api_key=BYVoyJ87w4TGzCnle5Hq',
    base64String,
    {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    }
  );

  const predictions = response.data.predictions || [];
  resultsBox.innerHTML = `<h3>Résultats détectés :</h3>`;

  // --- 🟩 Nettoyer un ancien canvas s'il existe ---
  const oldCanvas = document.getElementById("overlay");
  if (oldCanvas) oldCanvas.remove();

  // --- 🟩 Créer un canvas au-dessus de l'image ---
  const preview = document.getElementById("preview");
  const canvas = document.createElement("canvas");
  canvas.id = "overlay";
  canvas.width = preview.width;
  canvas.height = preview.height;
  canvas.style.position = "absolute";
  canvas.style.left = preview.offsetLeft + "px";
  canvas.style.top = preview.offsetTop + "px";
  canvas.style.pointerEvents = "none";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.lineWidth = 2;
  ctx.font = "16px Arial";
  ctx.textBaseline = "top";

  if (predictions.length === 0) {
    resultsBox.innerHTML += "<p>Aucun fruit détecté.</p>";
  } else {
    predictions.forEach((pred, index) => {
      const label = pred.class || classNames[pred.class_id] || "Inconnu";
      const confidence = (pred.confidence * 100).toFixed(1);

      // ---  Coordonnées du rectangle ---
      const x = pred.x - pred.width / 2;
      const y = pred.y - pred.height / 2;
      const w = pred.width;
      const h = pred.height;

      // --- Tracer le rectangle ---
      ctx.strokeStyle = "#00FF00"; // Vert
      ctx.strokeRect(x, y, w, h);

      // --- Ajouter le label au-dessus ---
      ctx.fillStyle = "rgba(0, 255, 0, 0.3)";
      ctx.fillRect(x, y - 20, ctx.measureText(label).width + 10, 20);
      ctx.fillStyle = "#000";
      ctx.fillText(label, x + 5, y - 18);

      resultsBox.innerHTML += `<p><strong>Fruit ${index + 1} :</strong> ${label} (${confidence}%)</p>`;
    });
  }
} catch (error) {
  const message = error.response?.data?.error || error.message || "Erreur inconnue";
  errorBox.textContent = "Erreur : " + message;
  console.error("Erreur API :", message);
}
      }

      reader.readAsDataURL(selectedFile);
    });