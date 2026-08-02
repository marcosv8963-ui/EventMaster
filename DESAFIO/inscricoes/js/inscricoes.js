// EventMaster - CRUD de Inscrições

function popularSelects() {
  const eventos = EM.getEventos();
  const participantes = EM.getParticipantes();

  document.getElementById("inscricaoEvento").innerHTML = eventos
    .map(e => `<option value="${e.id}">${e.nome}</option>`).join("");

  document.getElementById("inscricaoParticipante").innerHTML = participantes
    .map(p => `<option value="${p.id}">${p.nome}</option>`).join("");
}

function renderInscricoes() {
  const inscricoes = EM.getInscricoes();
  const eventos = EM.getEventos();
  const participantes = EM.getParticipantes();
  const tbody = document.getElementById("tabelaInscricoes");

  if (inscricoes.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted">Nenhuma inscrição cadastrada.</td></tr>';
    return;
  }

  tbody.innerHTML = inscricoes.map(i => {
    const evento = eventos.find(e => e.id === i.idEvento);
    const participante = participantes.find(p => p.id === i.idParticipante);
    return `
      <tr>
        <td>${evento ? evento.nome : "Evento removido"}</td>
        <td>${participante ? participante.nome : "Participante removido"}</td>
        <td>${i.dataInscricao}</td>
        <td>${i.status}</td>
        <td>
          <button class="btn btn-sm btn-outline-primary" onclick="abrirEdicaoInscricao(${i.id})">Editar</button>
          <button class="btn btn-sm btn-outline-danger" onclick="excluirInscricao(${i.id})">Excluir</button>
        </td>
      </tr>
    `;
  }).join("");
}

function abrirNovaInscricao() {
  popularSelects();
  document.getElementById("formInscricao").reset();
  document.getElementById("inscricaoId").value = "";
  document.getElementById("inscricaoModalTitulo").textContent = "Nova Inscrição";
}

function abrirEdicaoInscricao(id) {
  const i = EM.getInscricao(id);
  if (!i) return;
  popularSelects();
  document.getElementById("inscricaoId").value = i.id;
  document.getElementById("inscricaoEvento").value = i.idEvento;
  document.getElementById("inscricaoParticipante").value = i.idParticipante;
  document.getElementById("inscricaoData").value = i.dataInscricao;
  document.getElementById("inscricaoStatus").value = i.status;
  document.getElementById("inscricaoModalTitulo").textContent = "Editar Inscrição";
  new bootstrap.Modal(document.getElementById("inscricaoModal")).show();
}

function excluirInscricao(id) {
  if (confirm("Deseja excluir esta inscrição?")) {
    EM.deleteInscricao(id);
    renderInscricoes();
  }
}

document.getElementById("formInscricao").addEventListener("submit", function (ev) {
  ev.preventDefault();
  const id = document.getElementById("inscricaoId").value;
  const inscricao = {
    id: id ? Number(id) : undefined,
    idEvento: document.getElementById("inscricaoEvento").value,
    idParticipante: document.getElementById("inscricaoParticipante").value,
    dataInscricao: document.getElementById("inscricaoData").value,
    status: document.getElementById("inscricaoStatus").value,
  };
  EM.saveInscricao(inscricao);
  bootstrap.Modal.getInstance(document.getElementById("inscricaoModal")).hide();
  renderInscricoes();
});

renderInscricoes();
