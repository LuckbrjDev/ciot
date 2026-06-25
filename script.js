const form = document.querySelector("#ciot-form");
const result = document.querySelector("#result");
const resetButton = document.querySelector("#reset-form");
const themeToggle = document.querySelector("#theme-toggle");
const scenarioContainer = document.querySelector("#scenario-cards");
const faqList = document.querySelector("#faq-list");

const scenarios = [
  {
    title: "Carga própria + caminhão próprio + motorista CLT",
    description: "Em regra, indica transporte próprio quando não existe pagamento de frete a terceiro.",
    values: {
      cargoOwner: "own",
      freightPayment: "no",
      freightPayer: "none",
      contractor: "ownOperation",
      personType: "company",
      rntrcCategory: "unknown",
      rntrcStatus: "unknown",
      truckOwner: "own",
      driverType: "employee",
      executor: "ownFleet",
      hasToll: "unknown",
      tripStarted: "no",
      subcontracted: "no",
      operationComplexity: "simple",
      hasRequiredData: "partial",
      distanceKnown: "unknown",
      cargoType: "unknown",
      axlesKnown: "unknown",
      freightValueKnown: "noFreight"
    }
  },
  {
    title: "Carga própria + TAC contratado",
    description: "Há contratação de transporte remunerado. CIOT, PEF, Vale-Pedágio e Piso Mínimo devem ser analisados.",
    values: {
      cargoOwner: "own",
      freightPayment: "yes",
      freightPayer: "cargoOwner",
      contractor: "cargoOwner",
      personType: "individual",
      rntrcCategory: "tac",
      rntrcStatus: "active",
      truckOwner: "thirdParty",
      driverType: "autonomous",
      executor: "tac",
      hasToll: "yes",
      tripStarted: "no",
      subcontracted: "no",
      operationComplexity: "simple",
      hasRequiredData: "yes",
      distanceKnown: "known",
      cargoType: "general",
      axlesKnown: "known",
      freightValueKnown: "known"
    }
  },
  {
    title: "Carga de cliente + frota própria",
    description: "Indica prestação de serviço de transporte por empresa, normalmente enquadrada como ETC quando cadastrada.",
    values: {
      cargoOwner: "thirdParty",
      freightPayment: "yes",
      freightPayer: "cargoOwner",
      contractor: "cargoOwner",
      personType: "company",
      rntrcCategory: "etc",
      rntrcStatus: "active",
      truckOwner: "own",
      driverType: "employee",
      executor: "ownFleet",
      hasToll: "yes",
      tripStarted: "no",
      subcontracted: "no",
      operationComplexity: "simple",
      hasRequiredData: "yes",
      distanceKnown: "known",
      cargoType: "general",
      axlesKnown: "known",
      freightValueKnown: "known"
    }
  },
  {
    title: "Transportadora subcontrata TAC",
    description: "A cadeia de contratação precisa ser analisada para definir responsabilidades e registros.",
    values: {
      cargoOwner: "thirdParty",
      freightPayment: "yes",
      freightPayer: "carrier",
      contractor: "carrier",
      personType: "individual",
      rntrcCategory: "tac",
      rntrcStatus: "active",
      truckOwner: "thirdParty",
      driverType: "autonomous",
      executor: "tac",
      hasToll: "yes",
      tripStarted: "no",
      subcontracted: "yes",
      operationComplexity: "logisticsChain",
      hasRequiredData: "partial",
      distanceKnown: "known",
      cargoType: "general",
      axlesKnown: "unknown",
      freightValueKnown: "known"
    }
  },
  {
    title: "Cooperativa executando transporte",
    description: "O caso deve ser tratado como CTC quando a operação é executada por cooperativa cadastrada.",
    values: {
      cargoOwner: "thirdParty",
      freightPayment: "yes",
      freightPayer: "cargoOwner",
      contractor: "cargoOwner",
      personType: "cooperative",
      rntrcCategory: "ctc",
      rntrcStatus: "active",
      truckOwner: "thirdParty",
      driverType: "cooperative",
      executor: "ctc",
      hasToll: "unknown",
      tripStarted: "no",
      subcontracted: "no",
      operationComplexity: "simple",
      hasRequiredData: "yes",
      distanceKnown: "known",
      cargoType: "general",
      axlesKnown: "known",
      freightValueKnown: "known"
    }
  },
  {
    title: "Caminhão alugado + motorista empregado",
    description: "A propriedade do veículo não define sozinha a obrigação. O ponto principal é quem contratou e se há frete.",
    values: {
      cargoOwner: "own",
      freightPayment: "no",
      freightPayer: "none",
      contractor: "ownOperation",
      personType: "company",
      rntrcCategory: "unknown",
      rntrcStatus: "unknown",
      truckOwner: "rented",
      driverType: "employee",
      executor: "ownFleet",
      hasToll: "unknown",
      tripStarted: "no",
      subcontracted: "no",
      operationComplexity: "simple",
      hasRequiredData: "partial",
      distanceKnown: "unknown",
      cargoType: "unknown",
      axlesKnown: "unknown",
      freightValueKnown: "noFreight"
    }
  }
];

const faqs = [
  {
    q: "Toda viagem gera CIOT?",
    a: "Não. Primeiro verifique quem contratou, quem executará, se existe frete e se a operação se enquadra nas regras vigentes."
  },
  {
    q: "Caminhão próprio elimina a obrigação de CIOT?",
    a: "Não necessariamente. A propriedade do caminhão isoladamente não define a obrigação. É preciso identificar carga, contratante, frete e executor."
  },
  {
    q: "Transporte de carga própria gera CIOT?",
    a: "Deve ser analisado. Se for transporte próprio, sem contratação de frete de terceiros, normalmente fica fora da lógica de transporte remunerado."
  },
  {
    q: "Quem é TAC?",
    a: "TAC é o transportador autônomo de cargas. A confirmação segura deve ser feita pelo RNTRC e pela forma de contratação."
  },
  {
    q: "Quem é ETC?",
    a: "ETC é a empresa de transporte rodoviário de cargas, pessoa jurídica que presta serviço de transporte mediante remuneração."
  },
  {
    q: "Quem é CTC?",
    a: "CTC é a cooperativa de transporte rodoviário de cargas, atuando por intermédio de seus cooperados e conforme regras aplicáveis."
  },
  {
    q: "Vale-Pedágio é a mesma coisa que CIOT?",
    a: "Não. O Vale-Pedágio possui regra própria e deve ser analisado separadamente. Uma obrigação não substitui a outra."
  },
  {
    q: "Posso incluir pedágio no frete?",
    a: "Quando houver incidência de Vale-Pedágio Obrigatório, o pedágio não deve ser tratado como simples parcela do frete."
  },
  {
    q: "Quais dados conferir antes de preencher CIOT?",
    a: "Contratante, transportador, RNTRC, categoria, motorista, veículo, origem, destino, valor do frete e dados da carga."
  },
  {
    q: "Posso alterar motorista, placa ou frete depois?",
    a: "Depende da fase da operação e das regras do sistema. Primeiro identifique o que mudou, quando mudou e quais documentos já foram emitidos."
  },
  {
    q: "Quando devo escalar o atendimento?",
    a: "Quando houver dúvida jurídica, regulatória, informações contraditórias ou situação não prevista nos procedimentos conhecidos."
  },
  {
    q: "Quais dados preciso para analisar Piso Mínimo?",
    a: "Distância, tipo de carga, quantidade de eixos, veículo utilizado, valor do frete, contratante e transportador."
  },
  {
    q: "Operação complexa muda a resposta?",
    a: "Sim. Múltiplos participantes, veículos, trechos, redespacho, transbordo ou operador logístico exigem mapeamento completo da cadeia."
  }
];

function classifyOperation(data) {
  const isFreight = data.freightPayment === "yes";
  const isOwnCargo = data.cargoOwner === "own";
  const isOwnExecutor = data.executor === "ownFleet";
  const isOwnOperation = data.contractor === "ownOperation";
  const hasThirdPartyCargo = data.cargoOwner === "thirdParty";
  const hasToll = data.hasToll === "yes";

  let category = "Operação a confirmar";
  let categoryDetail = "Consulte o RNTRC e confirme a forma de contratação antes de orientar o cliente.";

  const rntrcCategory = data.rntrcCategory;
  const rntrcKnown = rntrcCategory !== "unknown";
  const categoryConflict = hasCategoryConflict(data);

  if (categoryConflict) {
    category = "Dados contraditórios";
    categoryDetail = "As respostas indicam conflito entre tipo de pessoa, RNTRC, motorista ou forma de execução. Corrija os dados antes de concluir.";
  } else if (rntrcKnown) {
    category = rntrcCategory.toUpperCase();
    categoryDetail = getRntrcCategoryDetail(data);
  } else if (!isFreight && isOwnCargo && isOwnExecutor && isOwnOperation) {
    category = "Transporte próprio";
    categoryDetail = "A carga, a operação e a execução permanecem na própria empresa, sem frete pago a terceiro.";
  } else if (data.executor === "tac" || data.driverType === "autonomous") {
    category = "TAC";
    categoryDetail = "Há indício de transportador autônomo contratado. Confirme RNTRC, contrato e remuneração.";
  } else if (data.executor === "ctc" || data.driverType === "cooperative") {
    category = "CTC";
    categoryDetail = "A execução parece envolver cooperativa. Confirme o cadastro e as regras aplicáveis à CTC.";
  } else if (data.executor === "etc" || (isFreight && (hasThirdPartyCargo || isOwnExecutor))) {
    category = "ETC";
    categoryDetail = "Há prestação de serviço de transporte por empresa/transportadora. Confirme categoria no RNTRC.";
  }

  const ciot = getCiotGuidance(data, category, isFreight);
  const toll = getTollGuidance(data, isFreight, hasToll);
  const floor = getFloorGuidance(data, category, isFreight);
  const filling = getFillingGuidance(data, ciot);
  const complexity = getComplexityGuidance(data);
  const warnings = getWarnings(data, category);

  return { category, categoryDetail, ciot, toll, floor, filling, complexity, warnings };
}

function hasCategoryConflict(data) {
  if (data.personType === "company" && data.rntrcCategory === "tac") return true;
  if (data.personType === "individual" && data.rntrcCategory === "etc") return true;
  if (data.personType !== "cooperative" && data.rntrcCategory === "ctc" && data.driverType !== "cooperative") return true;
  if (data.driverType === "employee" && data.rntrcCategory === "tac" && data.executor === "ownFleet") return true;
  return false;
}

function getRntrcCategoryDetail(data) {
  if (data.rntrcCategory === "tac") {
    return "RNTRC informado como TAC. Confirme se é pessoa física/autônoma e se não há vínculo CLT nessa relação.";
  }

  if (data.rntrcCategory === "etc") {
    return "RNTRC informado como ETC. Confirme se a empresa está prestando transporte remunerado ou realizando transporte próprio.";
  }

  return "RNTRC informado como CTC. Confirme a atuação da cooperativa e dos cooperados na operação.";
}

function getCiotGuidance(data, category, isFreight) {
  if (category === "Dados contraditórios") {
    return {
      status: "Não concluir ainda",
      level: "danger",
      text: "Há informações incompatíveis. Confirme RNTRC, tipo de pessoa, vínculo do motorista e quem executará efetivamente a viagem antes de analisar CIOT."
    };
  }

  if (category === "Transporte próprio") {
    return {
      status: "Normalmente não gera CIOT",
      level: "ok",
      text: "Se não há contratação de transporte remunerado, a operação tende a ser transporte próprio. Ainda assim, confira os documentos fiscais e se não existe terceiro executando a viagem."
    };
  }

  if (isFreight && ["TAC", "ETC", "CTC"].includes(category)) {
    return {
      status: "Analisar emissão de CIOT",
      level: "warn",
      text: "Há contratação remunerada de transporte. Verifique RNTRC, PEF, contratante, contratado, valor do frete, origem, destino, veículo e dados da carga antes da execução."
    };
  }

  return {
    status: "Indefinido",
    level: "danger",
    text: "As respostas não bastam para concluir. Confirme se existe prestação de serviço de transporte e quem remunera a operação."
  };
}

function getTollGuidance(data, isFreight, hasToll) {
  if (!hasToll) {
    return {
      status: data.hasToll === "unknown" ? "Verificar rota" : "Sem indício inicial",
      level: data.hasToll === "unknown" ? "warn" : "ok",
      text: data.hasToll === "unknown"
        ? "Confirme se a rota possui praças de pedágio antes de concluir sobre Vale-Pedágio."
        : "Se a rota não possui pedágio, não há indicação prática de Vale-Pedágio para essa viagem."
    };
  }

  if (isFreight) {
    return {
      status: "Analisar Vale-Pedágio",
      level: "warn",
      text: "Com rota pedagiada e contratação de transporte, identifique o contratante e aplique a regra do Vale-Pedágio separadamente do CIOT."
    };
  }

  return {
    status: "Análise específica",
    level: "warn",
    text: "Há pedágio, mas as respostas indicam ausência de frete. Confirme se é transporte próprio ou se existe contratação indireta."
  };
}

function getFloorGuidance(data, category, isFreight) {
  if (category === "Dados contraditórios") {
    return "Não conclua Piso Mínimo enquanto os dados cadastrais e operacionais estiverem contraditórios.";
  }

  if (!isFreight || category === "Transporte próprio") {
    return "Sem frete contratado, o Piso Mínimo normalmente não é o primeiro ponto da análise.";
  }

  const missing = [];
  if (data.distanceKnown !== "known") missing.push("distância");
  if (data.axlesKnown !== "known") missing.push("eixos");
  if (data.freightValueKnown !== "known") missing.push("valor do frete");
  if (data.cargoType === "unknown") missing.push("tipo de carga");

  if (missing.length) {
    return `Piso Mínimo deve ser analisado, mas faltam dados: ${missing.join(", ")}. Colete essas informações antes de orientar.`;
  }

  return "Dados essenciais do Piso Mínimo informados. Compare distância, carga, eixos e valor do frete com a tabela vigente da ANTT quando aplicável.";
}

function getFillingGuidance(data, ciot) {
  if (ciot.level === "ok") {
    return "Se a operação não exigir CIOT, mantenha a conferência documental normal da viagem.";
  }

  if (data.hasRequiredData === "yes") {
    return "Dados mínimos informados. Antes de salvar, confira contratante, transportador, RNTRC, frete, origem, destino, veículo e carga.";
  }

  if (data.hasRequiredData === "partial") {
    return "Não oriente o preenchimento definitivo ainda. Solicite os dados pendentes antes de concluir qualquer registro.";
  }

  return "Faltam dados essenciais. O suporte deve coletar informações antes de orientar emissão, retificação ou cancelamento.";
}

function getComplexityGuidance(data) {
  if (data.operationComplexity === "simple") {
    return "Operação simples informada. Ainda assim, confirme os participantes antes de responder.";
  }

  if (data.operationComplexity === "unknown") {
    return "Complexidade não confirmada. Pergunte se há múltiplos participantes, veículos, entregas, trechos, redespacho ou transbordo.";
  }

  const labels = {
    multiStop: "múltiplas entregas ou destinos",
    multiVehicle: "múltiplos veículos ou trechos",
    logisticsChain: "operador logístico, redespacho, transbordo ou cadeia logística"
  };

  return `Caso complexo identificado: ${labels[data.operationComplexity]}. Mapeie toda a cadeia antes de orientar emissão, retificação, Vale-Pedágio ou Piso Mínimo.`;
}

function getWarnings(data, category) {
  const warnings = [];

  if (data.rntrcStatus === "unknown") {
    warnings.push("RNTRC ainda não consultado. Quando a categoria influenciar a resposta, consulte antes de concluir.");
  }

  if (data.rntrcStatus === "inactive") {
    warnings.push("RNTRC informado como inativo/irregular. Oriente regularização antes de operação que exija cadastro válido.");
  }

  if (data.personType === "company" && category === "TAC") {
    warnings.push("Empresa não deve ser classificada como TAC. Verifique se a categoria RNTRC foi informada corretamente.");
  }

  if (data.personType === "individual" && category === "ETC") {
    warnings.push("Pessoa física não deve ser tratada como ETC sem confirmação cadastral. Consulte o RNTRC.");
  }

  if (data.driverType === "employee" && category === "TAC") {
    warnings.push("Motorista CLT não atua como TAC nessa relação apenas por dirigir o caminhão.");
  }

  if (data.truckOwner !== "own") {
    warnings.push("A propriedade do caminhão não define sozinha a obrigação. Foque na contratação e na remuneração.");
  }

  if (data.subcontracted === "yes") {
    warnings.push("Há subcontratação. Identifique contratante original, subcontratante e executor efetivo da viagem.");
  }

  if (data.tripStarted === "yes") {
    warnings.push("A viagem já começou. Alterações, cancelamentos ou retificações podem ter restrições conforme documentos e regras do sistema.");
  }

  if (data.freightPayment === "yes" && ["unknown", "none"].includes(data.freightPayer)) {
    warnings.push("Existe frete, mas o pagador não foi identificado. Confirme quem remunera o transporte.");
  }

  if (data.operationComplexity !== "simple") {
    warnings.push("Operações complexas exigem registro de participantes, trechos, documentos e responsabilidades antes da orientação.");
  }

  if (category === "TAC" && data.rntrcStatus !== "active") {
    warnings.push("Confirme RNTRC ativo e categoria do transportador antes de orientar o cliente.");
  }

  return warnings;
}

function getFormData() {
  return Object.fromEntries(new FormData(form).entries());
}

function renderResult(analysis) {
  result.innerHTML = `
    <p class="eyebrow">Resultado orientativo</p>
    <h3>${analysis.category}</h3>
    <p>${analysis.categoryDetail}</p>
    <div class="badges">
      <span class="badge ${badgeClass(analysis.ciot.level)}">CIOT: ${analysis.ciot.status}</span>
      <span class="badge ${badgeClass(analysis.toll.level)}">Vale-Pedágio: ${analysis.toll.status}</span>
    </div>
    <ul class="result-list">
      <li><strong>CIOT:</strong> ${analysis.ciot.text}</li>
      <li><strong>Preenchimento:</strong> ${analysis.filling}</li>
      <li><strong>Complexidade:</strong> ${analysis.complexity}</li>
      <li><strong>Vale-Pedágio:</strong> ${analysis.toll.text}</li>
      <li><strong>Piso Mínimo:</strong> ${analysis.floor}</li>
      ${analysis.warnings.map((item) => `<li><strong>Atenção:</strong> ${item}</li>`).join("")}
    </ul>
  `;
}

function badgeClass(level) {
  if (level === "danger") return "danger";
  if (level === "warn") return "warn";
  return "";
}

function fillScenario(values) {
  for (const [key, value] of Object.entries(values)) {
    form.elements[key].value = value;
  }
  renderResult(classifyOperation(getFormData()));
  document.querySelector("#simulador").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderScenarios() {
  scenarioContainer.innerHTML = scenarios.map((scenario, index) => `
    <article class="scenario-card">
      <h3>${scenario.title}</h3>
      <p>${scenario.description}</p>
      <button type="button" data-scenario="${index}">Testar este cenário</button>
    </article>
  `).join("");

  scenarioContainer.addEventListener("click", (event) => {
    const button = event.target.closest("[data-scenario]");
    if (!button) return;
    fillScenario(scenarios[Number(button.dataset.scenario)].values);
  });
}

function renderFaqs() {
  faqList.innerHTML = faqs.map((item) => `
    <details>
      <summary>${item.q}</summary>
      <p>${item.a}</p>
    </details>
  `).join("");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  renderResult(classifyOperation(getFormData()));
});

resetButton.addEventListener("click", () => {
  form.reset();
  result.innerHTML = `
    <p class="eyebrow">Resultado</p>
    <h3>Preencha o simulador para receber a orientação.</h3>
    <p>O retorno aparecerá aqui com classificação, CIOT, Vale-Pedágio e próximos passos.</p>
  `;
});

function setTheme(mode) {
  const isDark = mode === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.textContent = isDark ? "Modo claro" : "Modo escuro";
  saveTheme(mode);
}

themeToggle.addEventListener("click", () => {
  setTheme(document.body.classList.contains("dark-mode") ? "light" : "dark");
});

function saveTheme(mode) {
  try {
    window.localStorage?.setItem("ciot-theme", mode);
  } catch {
    // Theme still works for the current session when browser storage is unavailable.
  }
}

function loadTheme() {
  try {
    return window.localStorage?.getItem("ciot-theme");
  } catch {
    return null;
  }
}

const savedTheme = loadTheme();
if (savedTheme === "dark") {
  setTheme("dark");
} else {
  setTheme("light");
}

renderScenarios();
renderFaqs();
