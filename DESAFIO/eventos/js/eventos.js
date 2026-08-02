// EventMaster - CRUD de Eventos

function renderEventos() {
  const eventos = EM.getEventos();
  const tbody = document.getElementById("tabelaEventos");

  if (eventos.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">Nenhum evento cadastrado.</td></tr>';
    return;
  }

  tbody.innerHTML = eventos.map(e => `
    <tr>
      <td>${e.nome}</td>
      <td>${e.data}</td>
      <td>${e.local}</td>
      <td>${e.capacidade}</td>
      <td>${e.status}</td>
      <td>
        <button class="btn btn-sm btn-outline-primary" onclick="abrirEdicaoEvento(${e.id})">Editar</button>
        <button class="btn btn-sm btn-outline-danger" onclick="excluirEvento(${e.id})">Excluir</button>
      </td>
    </tr>
  `).join("");
}

function abrirNovoEvento() {
  document.getElementById("formEvento").reset();
  document.getElementById("eventoId").value = "";
  document.getElementById("eventoModalTitulo").textContent = "Novo Evento";
}

function abrirEdicaoEvento(id) {
  const evento = EM.getEvento(id);
  if (!evento) return;
  document.getElementById("eventoId").value = evento.id;
  document.getElementById("eventoNome").value = evento.nome;
  document.getElementById("eventoDescricao").value = evento.descricao;
  document.getElementById("eventoData").value = evento.data;
  document.getElementById("eventoLocal").value = evento.local;
  document.getElementById("eventoCapacidade").value = evento.capacidade;
  document.getElementById("eventoStatus").value = evento.status;
  document.getElementById("eventoModalTitulo").textContent = "Editar Evento";
  new bootstrap.Modal(document.getElementById("eventoModal")).show();
}

function excluirEvento(id) {
  if (confirm("Deseja excluir este evento?")) {
    EM.deleteEvento(id);
    renderEventos();
  }
}

document.getElementById("formEvento").addEventListener("submit", function (ev) {
  ev.preventDefault();
  const id = document.getElementById("eventoId").value;
  const evento = {
    id: id ? Number(id) : undefined,
    nome: document.getElementById("eventoNome").value,
    descricao: document.getElementById("eventoDescricao").value,
    data: document.getElementById("eventoData").value,
    local: document.getElementById("eventoLocal").value,
    capacidade: Number(document.getElementById("eventoCapacidade").value),
    status: document.getElementById("eventoStatus").value,
  };
  EM.saveEvento(evento);
  bootstrap.Modal.getInstance(document.getElementById("eventoModal")).hide();
  renderEventos();
});

renderEventos();
