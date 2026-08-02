/* =========================================================
   EventMaster — camada de persistência (LocalStorage)
   Compartilhada pelas três entidades: eventos, participantes
   e inscrições. Sem dependências externas.
   ========================================================= */

const EM_KEYS = {
  eventos: "eventmaster_eventos",
  participantes: "eventmaster_participantes",
  inscricoes: "eventmaster_inscricoes",
  seeded: "eventmaster_seeded",
};

const EM_SEED = {
  eventos: [
    {
      id: 1,
      nome: "Workshop de Desenvolvimento Web",
      descricao: "Workshop prático sobre HTML, CSS e JavaScript para iniciantes",
      data: "2026-08-15",
      local: "Auditório Central - IFSul",
      capacidade: 50,
      status: "aberto",
    },
    {
      id: 2,
      nome: "Semana Acadêmica de Sistemas para Internet",
      descricao: "Evento com palestras e minicursos sobre tecnologias web modernas",
      data: "2026-09-10",
      local: "Centro de Convenções - Picada Café",
      capacidade: 120,
      status: "aberto",
    },
    {
      id: 3,
      nome: "Hackathon EventMaster",
      descricao: "Competição de 24 horas para desenvolvimento de soluções inovadoras",
      data: "2026-06-05",
      local: "Laboratório de Informática 2",
      capacidade: 30,
      status: "encerrado",
    },
  ],
  participantes: [
    { id: 1, nome: "Ana Beatriz Fagundes", email: "ana.fagundes@email.com", telefone: "(51) 99123-4567" },
    { id: 2, nome: "Carlos Eduardo Schmidt", email: "carlos.schmidt@email.com", telefone: "(51) 98876-1122" },
    { id: 3, nome: "Juliana Petry Weber", email: "juliana.weber@email.com", telefone: "(51) 99555-8899" },
  ],
  inscricoes: [
    { id: 1, idEvento: 1, idParticipante: 1, dataInscricao: "2026-07-20", status: "confirmada" },
    { id: 2, idEvento: 2, idParticipante: 2, dataInscricao: "2026-07-22", status: "pendente" },
    { id: 3, idEvento: 1, idParticipante: 3, dataInscricao: "2026-07-24", status: "cancelada" },
  ],
};

function emSeedIfEmpty() {
  if (localStorage.getItem(EM_KEYS.seeded)) return;
  Object.keys(EM_KEYS).forEach((k) => {
    if (k === "seeded") return;
    const key = EM_KEYS[k];
    if (!localStorage.getItem(key)) {
      localStorage.setItem(key, JSON.stringify(EM_SEED[k]));
    }
  });
  localStorage.setItem(EM_KEYS.seeded, "1");
}

function emRead(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("Erro ao ler localStorage:", e);
    return [];
  }
}

function emWrite(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function emNextId(list) {
  return list.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}

/* ---------- API genérica de CRUD por entidade ---------- */

const EM = {
  init() {
    emSeedIfEmpty();
  },

  // Eventos
  getEventos() { return emRead(EM_KEYS.eventos); },
  getEvento(id) { return this.getEventos().find((e) => e.id === Number(id)); },
  saveEvento(evento) {
    const list = this.getEventos();
    if (evento.id) {
      const idx = list.findIndex((e) => e.id === Number(evento.id));
      list[idx] = { ...list[idx], ...evento, id: Number(evento.id) };
    } else {
      evento.id = emNextId(list);
      list.push(evento);
    }
    emWrite(EM_KEYS.eventos, list);
    return evento;
  },
  deleteEvento(id) {
    emWrite(EM_KEYS.eventos, this.getEventos().filter((e) => e.id !== Number(id)));
    // remove inscrições órfãs
    emWrite(EM_KEYS.inscricoes, this.getInscricoes().filter((i) => i.idEvento !== Number(id)));
  },

  // Participantes
  getParticipantes() { return emRead(EM_KEYS.participantes); },
  getParticipante(id) { return this.getParticipantes().find((p) => p.id === Number(id)); },
  saveParticipante(p) {
    const list = this.getParticipantes();
    if (p.id) {
      const idx = list.findIndex((x) => x.id === Number(p.id));
      list[idx] = { ...list[idx], ...p, id: Number(p.id) };
    } else {
      p.id = emNextId(list);
      list.push(p);
    }
    emWrite(EM_KEYS.participantes, list);
    return p;
  },
  deleteParticipante(id) {
    emWrite(EM_KEYS.participantes, this.getParticipantes().filter((p) => p.id !== Number(id)));
    emWrite(EM_KEYS.inscricoes, this.getInscricoes().filter((i) => i.idParticipante !== Number(id)));
  },

  // Inscrições
  getInscricoes() { return emRead(EM_KEYS.inscricoes); },
  getInscricao(id) { return this.getInscricoes().find((i) => i.id === Number(id)); },
  saveInscricao(i) {
    const list = this.getInscricoes();
    i.idEvento = Number(i.idEvento);
    i.idParticipante = Number(i.idParticipante);
    if (i.id) {
      const idx = list.findIndex((x) => x.id === Number(i.id));
      list[idx] = { ...list[idx], ...i, id: Number(i.id) };
    } else {
      i.id = emNextId(list);
      list.push(i);
    }
    emWrite(EM_KEYS.inscricoes, list);
    return i;
  },
  deleteInscricao(id) {
    emWrite(EM_KEYS.inscricoes, this.getInscricoes().filter((i) => i.id !== Number(id)));
  },

  resetSeed() {
    localStorage.removeItem(EM_KEYS.seeded);
    localStorage.removeItem(EM_KEYS.eventos);
    localStorage.removeItem(EM_KEYS.participantes);
    localStorage.removeItem(EM_KEYS.inscricoes);
    emSeedIfEmpty();
  },
};

EM.init();
