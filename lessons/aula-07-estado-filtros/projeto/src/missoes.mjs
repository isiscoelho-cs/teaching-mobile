// Implementação das quatro missões da Aula 07.
// As funções são puras: não alteram as coleções recebidas.
export function classificarTela(status, base, visiveis) {
  if (status === 'carregando') return 'carregando';
  if (status === 'erro') return 'erro';
  if (base.length === 0) return 'vazia';
  if (visiveis.length === 0) return 'semResultado';
  return 'conteudo';
}

export function filtrar(registros, busca, categoria = 'Todas', periodo = 'Todos') {
  const termo = String(busca ?? '').trim().toLowerCase();
  return registros.filter((registro) => {
    const titulo = String(registro.titulo ?? '').trim().toLowerCase();
    const correspondeTexto = termo === '' || titulo.includes(termo);
    const correspondeCategoria = categoria === 'Todas' || registro.categoria === categoria;
    const correspondePeriodo = periodo === 'Todos' || registro.periodo === periodo;
    return correspondeTexto && correspondeCategoria && correspondePeriodo;
  });
}

export function prepararLista(visiveis) {
  return visiveis.map((item) => ({ key: String(item.id), item }));
}

export function resumir(visiveis, trilha) {
  if (visiveis.length === 0) {
    return { total: 0, segundo: 0, barras: [] };
  }

  if (trilha === 'memorias') {
    const contagens = new Map();
    for (const item of visiveis) {
      contagens.set(item.categoria, (contagens.get(item.categoria) ?? 0) + 1);
    }
    const maior = Math.max(...contagens.values());
    const barras = [...contagens.entries()].map(([nome, valor]) => ({
      nome,
      valor,
      unidade: 'memórias',
      largura: maior > 0 ? (valor / maior) * 100 : 0,
      texto: `${nome}: ${valor} memórias`,
    }));
    return { total: visiveis.length, segundo: contagens.size, barras };
  }

  const emAtencao = visiveis.filter((item) => item.categoria === 'atencao').length;
  const barras = visiveis
    .filter((item) => item.unidade === '%' && Number.isFinite(item.valor) && item.valor >= 0 && item.valor <= 100)
    .map((item) => {
      const periodo = typeof item.periodo === 'string' && item.periodo.trim()
        ? item.periodo.trim()
        : 'sem período';
      const nome = `${item.titulo} · ${periodo}`;
      const valor = item.valor;
      return { nome, valor, unidade: '%', largura: valor, texto: `${nome}: ${valor}%` };
    });

  return { total: visiveis.length, segundo: emAtencao, barras };
}
