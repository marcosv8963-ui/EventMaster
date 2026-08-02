// EventMaster - CRUD de Participantes

function renderParticipantes() {
  const participantes = EM.getParticipantes();
  const tbody = document.getElementById("tabelaParticipantes");

  if (participantes.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted">Nenhum participante cadastrado.</td></tr>';
    return;
  }

  tbody.innerHTML = participantes.map(p => `
    <tr>
      <td>${p.nome}</td>
      <td>${p.email}</td>
      <td>${p.telefone}</td>
      <td>
        <button class="btn btn-sm btn-outline-primary" onclick="abrirEdicaoParticipante(${p.id})">Editar</button>
        <button class="btn btn-sm btn-outline-danger" onclick="excluirParticipante(${p.id})">Excluir</button>
      </td>
    </tr>
  `).join("");
}

function abrirNovoParticipante() {
  document.getElementById("formParticipante").reset();
  document.getElementById("participanteId").value = "";
  document.getElementById("participanteModalTitulo").textContent = "Novo Participante";
}

function abrirEdicaoParticipante(id) {
  const p = EM.getParticipante(id);
  if (!p) return;
  document.getElementById("participanteId").value = p.id;
  document.getElementById("participanteNome").value = p.nome;
  document.getElementById("participanteEmail").value = p.email;
  document.getElementById("participanteTelefone").value = p.telefone;
  document.getElementById("participanteModalTitulo").textContent = "Editar Participante";
  new bootstrap.Modal(document.getElementById("participanteModal")).show();
}

function excluirParticipante(id) {
  if (confirm("Deseja excluir este participante?")) {
    EM.deleteParticipante(id);
    renderParticipantes();
  }
}

document.getElementById("formParticipante").addEventListener("submit", function (ev) {
  ev.preventDefault();
  const id = document.getElementById("participanteId").value;
  const participante = {
    id: id ? Number(id) : undefined,
    nome: document.getElementById("participanteNome").value,
    email: document.getElementById("participanteEmail").value,
    telefone: document.getElementById("participanteTelefone").value,
  };
  EM.saveParticipante(participante);
  bootstrap.Modal.getInstance(document.getElementById("participanteModal")).hide();
  renderParticipantes();
});

renderParticipantes();
