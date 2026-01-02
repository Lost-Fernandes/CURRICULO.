function gerarQRCode() {
  const canvas = document.getElementById("qrCode");

  if (!canvas) {
    console.error("Canvas do QR Code não encontrado");
    return;
  }

  const nome = document.getElementById("nomePreview")?.innerText || "Currículo Profissional";
  const cargo = document.getElementById("cargoPreview")?.innerText || "";
  const email = document.getElementById("emailPreview")?.innerText || "";
  const telefone = document.getElementById("telefonePreview")?.innerText || "";

  const textoQR = `
Currículo Profissional
Nome: ${nome}
Cargo: ${cargo}
Email: ${email}
Telefone: ${telefone}
  `.trim();

  new QRious({
    element: canvas,
    value: textoQR,
    size: 150,
    level: "H"
  });
}

/* GARANTE QUE RODE APÓS O HTML */
document.addEventListener("DOMContentLoaded", () => {
  gerarQRCode();
});
