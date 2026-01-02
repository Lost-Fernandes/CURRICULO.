/* ===== SELEÇÃO DOS ELEMENTOS ===== */
const nome = document.getElementById("nome");
const cargo = document.getElementById("cargo");
const endereco = document.getElementById("endereco");
const telefone = document.getElementById("telefone");
const email = document.getElementById("email");
const site = document.getElementById("site");
const perfil = document.getElementById("perfil");
const exp1 = document.getElementById("exp1");
const exp2 = document.getElementById("exp2");
const edu1 = document.getElementById("edu1");
const edu2 = document.getElementById("edu2");
const skills = document.getElementById("skills");
const foto = document.getElementById("foto");

const nomePreview = document.getElementById("nomePreview");
const cargoPreview = document.getElementById("cargoPreview");
const enderecoPreview = document.getElementById("enderecoPreview");
const telefonePreview = document.getElementById("telefonePreview");
const emailPreview = document.getElementById("emailPreview");
const sitePreview = document.getElementById("sitePreview");
const perfilPreview = document.getElementById("perfilPreview");
const exp1Preview = document.getElementById("exp1Preview");
const exp2Preview = document.getElementById("exp2Preview");
const edu1Preview = document.getElementById("edu1Preview");
const edu2Preview = document.getElementById("edu2Preview");
const skillsPreview = document.getElementById("skillsPreview");
const fotoPreview = document.getElementById("fotoPreview");

const curriculo = document.getElementById("curriculo");

/* ===== ATUALIZAÇÃO AUTOMÁTICA ===== */
const campos = document.querySelectorAll("input, textarea");
campos.forEach(campo => campo.addEventListener("input", atualizar));

/* ===== FOTO ===== */
foto.addEventListener("change", () => {
  if (!foto.files[0]) return;

  const reader = new FileReader();
  reader.onload = () => fotoPreview.src = reader.result;
  reader.readAsDataURL(foto.files[0]);
});

/* ===== ATUALIZAR CURRÍCULO ===== */
function atualizar() {
  nomePreview.innerText = nome.value || "SEU NOME";
  cargoPreview.innerText = cargo.value || "SUA PROFISSÃO";

  enderecoPreview.innerText = endereco.value ? "📍 " + endereco.value : "";
  telefonePreview.innerText = telefone.value ? "📞 " + telefone.value : "";
  emailPreview.innerText = email.value ? "✉️ " + email.value : "";
  sitePreview.innerText = site.value ? "🌐 " + site.value : "";

  perfilPreview.innerText = perfil.value || "";
  exp1Preview.innerText = exp1.value || "";
  exp2Preview.innerText = exp2.value || "";
  edu1Preview.innerText = edu1.value || "";
  edu2Preview.innerText = edu2.value || "";

  /* SKILLS */
  skillsPreview.innerHTML = "";
  skills.value.split(",").forEach(skill => {
    if (skill.trim()) {
      const div = document.createElement("div");
      div.className = "skill";
      div.innerHTML = `
        <span>${skill.trim()}</span>
        <div class="barra">
          <div style="width:${60 + Math.random() * 40}%"></div>
        </div>
      `;
      skillsPreview.appendChild(div);
    }
  });

  /* ATUALIZA QR CODE */
  gerarQRCode();
}

/* ===== GERAR QR CODE ===== */
function gerarQRCode() {
  const canvas = document.getElementById("qrCode");
  if (!canvas) return;

  // PRIORIDADE: LinkedIn > Site > WhatsApp
  let link = site.value;

  if (!link && telefone.value) {
    link = "https://wa.me/" + telefone.value.replace(/\D/g, "");
  }

  if (!link) {
    link = "https://google.com";
  }

  new QRious({
    element: canvas,
    value: link,
    size: 150,
    level: "H"
  });
}


/* ===== GERAR PDF ===== */
async function gerarPDF() {
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF("p", "mm", "a4");

  const canvas = await html2canvas(curriculo, {
    scale: 2,
    useCORS: true
  });

  const img = canvas.toDataURL("image/png");
  pdf.addImage(img, "PNG", 10, 10, 190, 0);
  pdf.save("curriculo-profissional.pdf");
}

/* ===== INICIALIZA ===== */
document.addEventListener("DOMContentLoaded", () => {
  atualizar();
});
