let selecoes = [
    { id: 1, pais: "Brasil", continente: "América do Sul", titulos: 5, emAtividade: true, grupo: "A" },
    { id: 2, pais: "Argentina", continente: "América do Sul", titulos: 3, emAtividade: true, grupo: "A" },
    { id: 3, pais: "Angola", continente: "África", titulos: 0, emAtividade: true, grupo: "A" },
    { id: 4, pais: "Austrália", continente: "Oceania", titulos: 0, emAtividade: true, grupo: "A" },
    { id: 5, pais: "França", continente: "Europa", titulos: 2, emAtividade: true, grupo: "B" },
    { id: 6, pais: "Itália", continente: "Europa", titulos: 4, emAtividade: false, grupo: "B" }, // Mantida a simulação de eliminação
    { id: 7, pais: "Mali", continente: "África", titulos: 0, emAtividade: true, grupo: "B" },
    { id: 8, pais: "Honduras", continente: "América do Norte", titulos: 0, emAtividade: true, grupo: "B" },
    { id: 9, pais: "Japão", continente: "Ásia", titulos: 0, emAtividade: true, grupo: "C" },
    { id: 10, pais: "Marrocos", continente: "África", titulos: 0, emAtividade: true, grupo: "C" },
    { id: 11, pais: "Suécia", continente: "Europa", titulos: 0, emAtividade: true, grupo: "C" },
    { id: 12, pais: "Costa Rica", continente: "América do Norte", titulos: 0, emAtividade: true, grupo: "C" },
    { id: 13, pais: "Estados Unidos", continente: "América do Norte", titulos: 0, emAtividade: true, grupo: "D" },
    { id: 14, pais: "Alemanha", continente: "Europa", titulos: 4, emAtividade: true, grupo: "D" },
    { id: 15, pais: "Irã", continente: "Ásia", titulos: 0, emAtividade: true, grupo: "D" },
    { id: 16, pais: "Argélia", continente: "África", titulos: 0, emAtividade: true, grupo: "D" },
    { id: 17, pais: "México", continente: "América do Norte", titulos: 0, emAtividade: true, grupo: "E" },
    { id: 18, pais: "Holanda", continente: "Europa", titulos: 0, emAtividade: true, grupo: "E" },
    { id: 19, pais: "Nigéria", continente: "África", titulos: 0, emAtividade: true, grupo: "E" },
    { id: 20, pais: "Arábia Saudita", continente: "Ásia", titulos: 0, emAtividade: true, grupo: "E" },
    { id: 21, pais: "Canadá", continente: "América do Norte", titulos: 0, emAtividade: true, grupo: "F" },
    { id: 22, pais: "Bélgica", continente: "Europa", titulos: 0, emAtividade: true, grupo: "F" },
    { id: 23, pais: "Camarões", continente: "África", titulos: 0, emAtividade: true, grupo: "F" },
    { id: 24, pais: "Coreia do Sul", continente: "Ásia", titulos: 0, emAtividade: true, grupo: "F" },
    { id: 25, pais: "Espanha", continente: "Europa", titulos: 1, emAtividade: true, grupo: "G" },
    { id: 26, pais: "Uruguai", continente: "América do Sul", titulos: 2, emAtividade: true, grupo: "G" },
    { id: 27, pais: "Gana", continente: "África", titulos: 0, emAtividade: true, grupo: "G" },
    { id: 28, pais: "Catar", continente: "Ásia", titulos: 0, emAtividade: true, grupo: "G" },
    { id: 29, pais: "Inglaterra", continente: "Europa", titulos: 1, emAtividade: true, grupo: "H" },
    { id: 30, pais: "Colômbia", continente: "América do Sul", titulos: 0, emAtividade: true, grupo: "H" },
    { id: 31, pais: "Senegal", continente: "África", titulos: 0, emAtividade: true, grupo: "H" },
    { id: 32, pais: "Panamá", continente: "América do Norte", titulos: 0, emAtividade: true, grupo: "H" },
    { id: 33, pais: "Portugal", continente: "Europa", titulos: 0, emAtividade: true, grupo: "I" },
    { id: 34, pais: "Equador", continente: "América do Sul", titulos: 0, emAtividade: true, grupo: "I" },
    { id: 35, pais: "Egito", continente: "África", titulos: 0, emAtividade: true, grupo: "I" },
    { id: 36, pais: "Iraque", continente: "Ásia", titulos: 0, emAtividade: true, grupo: "I" },
    { id: 37, pais: "Croácia", continente: "Europa", titulos: 0, emAtividade: true, grupo: "J" },
    { id: 38, pais: "Peru", continente: "América do Sul", titulos: 0, emAtividade: true, grupo: "J" },
    { id: 39, pais: "Tunísia", continente: "África", titulos: 0, emAtividade: true, grupo: "J" },
    { id: 40, pais: "Nova Zelândia", continente: "Oceania", titulos: 0, emAtividade: true, grupo: "J" },
    { id: 41, pais: "Dinamarca", continente: "Europa", titulos: 0, emAtividade: true, grupo: "K" },
    { id: 42, pais: "Chile", continente: "América do Sul", titulos: 0, emAtividade: true, grupo: "K" },
    { id: 43, pais: "África do Sul", continente: "África", titulos: 0, emAtividade: true, grupo: "K" },
    { id: 44, pais: "Uzbequistão", continente: "Ásia", titulos: 0, emAtividade: true, grupo: "K" },
    { id: 45, pais: "Suíça", continente: "Europa", titulos: 0, emAtividade: true, grupo: "L" },
    { id: 46, pais: "Paraguai", continente: "América do Sul", titulos: 0, emAtividade: true, grupo: "L" },
    { id: 47, pais: "Jamaica", continente: "América do Norte", titulos: 0, emAtividade: true, grupo: "L" },
    { id: 48, pais: "Emirados Árabes", continente: "Ásia", titulos: 0, emAtividade: true, grupo: "L" }
  ];

  console.log("***O Painel Financeiro***");

  const totalDeTitulos = selecoes.reduce((acumulador, selecao) => {
    return acumulador + selecao.titulos;
  }, 0);

  const custoInvestimento = totalDeTitulos * 5000000;

  console.log(`O total de investimento pela fifa em bonus é: ${custoInvestimento.toLocaleString('en-US')},00 dólares.\n`);
  
console.log("***Operação África***");
    const selecaoAfrica = selecoes.filter(selecao => {
    return selecao.continente === "África";
  })
  const nomesAfrica = selecaoAfrica.map(selecao => selecao.pais).join(", ");
  console.log(`Todas as seleções africanas na copa do mundo: ${nomesAfrica}.\n`);

  console.log("***Confronto Grupo A");
  const ConfrontoGrupoA = selecoes.filter(selecao => {
    return selecao.grupo === "A";
  })
  const nomesGrupoA = ConfrontoGrupoA.map(selecao => {
    return selecao.pais
  })

  const confrontoDireto = nomesGrupoA.join(" VS ")

  console.log(`Os confrontos do grupo A serão: ${confrontoDireto}\n`);

  if (selecoes[0].titulos >= 2 || selecoes[1].titulos >= 2){
    console.log("Alerta de Segurança: Jogo tenso!");
  } else {
    console.log("Protocolo padrão de segurança ativado. \n");
    
  }

  
  


  
  
  
 