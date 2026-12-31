// Lista de louvores do site. Edite aqui ou use gerenciar.html.
// Obrigatórios: titulo, artista. Opcionais: tom, youtube, cifra, letra, obs.
const LOUVORES = [
  {
    "titulo": "Abba",
    "artista": "Laura Souguellis",
    "tom": "C",
    "youtube": "https://www.youtube.com/watch?v=nBflm0gIKc0",
    "cifra": "https://www.cifraclub.com.br/laura-souguellis/abba/",
    "letra": "https://www.cifraclub.com.br/laura-souguellis/abba/letra/",
    "obs": "Versão simples: G e C, no tom G"
  },
  {
    "titulo": "Abraça-me",
    "artista": "David Quinlan",
    "tom": "G",
    "youtube": "https://www.youtube.com/watch?v=com5UB-SWYY",
    "cifra": "https://www.cifraclub.com.br/david-quinlan/abraca-me/",
    "letra": "https://www.cifraclub.com.br/david-quinlan/abraca-me/letra/",
    "obs": "Versão simples: G, C, D, Em e Am"
  },
  {
    "titulo": "Aclame ao Senhor",
    "artista": "Diante do Trono",
    "tom": "A",
    "youtube": "https://www.youtube.com/watch?v=U4l40DvaeGw",
    "cifra": "https://www.cifraclub.com.br/diante-do-trono/aclame-ao-senhor/"
  },
  {
    "titulo": "Anseio",
    "artista": "Diante do Trono",
    "tom": "F",
    "youtube": "https://www.youtube.com/watch?v=Oxkauifh6fc",
    "cifra": "https://www.cifraclub.com.br/diante-do-trono/anseio/gwpgsp.html",
    "obs": "Versão simples: G, C, D/F#, Em e Am, no tom G"
  },
  {
    "titulo": "Bondade de Deus",
    "artista": "Isaías Saad",
    "tom": "D",
    "youtube": "https://www.youtube.com/watch?v=mZ9yZYo9Mmk",
    "cifra": "https://www.cifraclub.com.br/isaias-saad/bondade-de-deus/",
    "letra": "https://www.cifraclub.com.br/isaias-saad/bondade-de-deus/letra/",
    "obs": "Capotraste na 2ª casa, com acordes na forma de C"
  },
  {
    "titulo": "Canção do Apocalipse",
    "artista": "Diante do Trono",
    "tom": "G",
    "youtube": "https://www.youtube.com/watch?v=5j0arvaKdqk",
    "cifra": "https://www.cifraclub.com.br/diante-do-trono/cancao-do-apocalipse/",
    "obs": "Versão simples: G, C, D e Am"
  },
  {
    "titulo": "Celebrai a Cristo",
    "artista": "Ministério Koinonya de Louvor",
    "tom": "G",
    "youtube": "https://www.youtube.com/watch?v=EG2T7SWMu_s",
    "cifra": "https://www.cifraclub.com.br/ministerio-kyrios/celebrai-cristo/",
    "obs": "Versão simples: G, C, D e Em"
  },
  {
    "titulo": "Conta as Bênçãos",
    "artista": "Cantor Cristão",
    "tom": "D",
    "youtube": "https://www.youtube.com/watch?v=31ufIZyEu48",
    "cifra": "https://www.cifraclub.com.br/cantor-cristao/conta-as-bencaos/",
    "letra": "https://www.cifraclub.com.br/cantor-cristao/conta-as-bencaos/letra/",
    "obs": "Versão simples: D, G, A e Em"
  },
  {
    "titulo": "Dá-me um Coração Segundo o Seu Coração",
    "artista": "Thalles Roberto",
    "tom": "G",
    "youtube": "https://www.youtube.com/watch?v=9TrpWVNHBzQ",
    "cifra": "https://www.cifraclub.com.br/thalles-roberto/da-me-um-coracao-segundo-o-seu-coracao/",
    "letra": "https://www.cifraclub.com.br/thalles-roberto/da-me-um-coracao-segundo-o-seu-coracao/letra/",
    "obs": "Versão simples: G, C, D/F# e Am"
  },
  {
    "titulo": "Ele Vem",
    "artista": "David Quinlan",
    "tom": "G",
    "youtube": "https://www.youtube.com/watch?v=jQI1KXfOsL8",
    "cifra": "https://www.cifraclub.com.br/david-quinlan/ele-vem/",
    "letra": "https://www.cifraclub.com.br/david-quinlan/ele-vem/letra/",
    "obs": "Versão simples: G, C, D e Em"
  },
  {
    "titulo": "Em Tua Presença",
    "artista": "Nívea Soares",
    "tom": "G",
    "youtube": "https://www.youtube.com/watch?v=wrAjrB73NR0",
    "cifra": "https://www.cifraclub.com.br/nivea-soares/em-tua-presenca/",
    "letra": "https://www.cifraclub.com.br/nivea-soares/em-tua-presenca/letra/",
    "obs": "Versão simples: G, C, D, Em e Am"
  },
  {
    "titulo": "Eu Te Quero",
    "artista": "Adoração & Adoradores",
    "tom": "G",
    "youtube": "https://www.youtube.com/watch?v=p4F0XaMrU78",
    "cifra": "https://www.cifraclub.com.br/adoracao-e-adoradores/eu-te-quero/",
    "letra": "https://www.cifraclub.com.br/adoracao-e-adoradores/eu-te-quero/letra/",
    "obs": "Versão simples: G, C, D, Em e Am"
  },
  {
    "titulo": "Eu Te Vejo em Tudo",
    "artista": "Casa Worship",
    "tom": "Ab",
    "youtube": "https://www.youtube.com/watch?v=SFiu3KLNd34",
    "cifra": "https://www.cifraclub.com.br/casa-worship/eu-te-vejo-em-tudo/",
    "letra": "https://www.cifraclub.com.br/casa-worship/eu-te-vejo-em-tudo/letra/",
    "obs": "Versão simples: G, C, D, Em e Am, com capotraste na 1ª casa"
  },
  {
    "titulo": "Grandioso És Tu",
    "artista": "Harpa Cristã",
    "tom": "Bb",
    "youtube": "https://www.youtube.com/watch?v=q_krGry3yFE",
    "cifra": "https://www.cifraclub.com.br/harpa-crista/grandioso-es-tu/",
    "obs": "Versão simples: G, C, D, Em e Am, com capotraste na 3ª casa"
  },
  {
    "titulo": "Leva-me",
    "artista": "Diante do Trono",
    "tom": "G",
    "youtube": "https://www.youtube.com/watch?v=5hLnOotoWOY",
    "cifra": "https://www.cifraclub.com.br/diante-do-trono/leva-me/",
    "obs": "Versão simples: G, C, D, Em e Am"
  },
  {
    "titulo": "Lugar Secreto",
    "artista": "Gabriela Rocha",
    "tom": "Am",
    "youtube": "https://www.youtube.com/watch?v=YnrN0o0lubM",
    "cifra": "https://www.cifraclub.com.br/gabriela-rocha/lugar-secreto/",
    "letra": "https://www.cifraclub.com.br/gabriela-rocha/lugar-secreto/letra/"
  },
  {
    "titulo": "Maior Prova de Amor",
    "artista": "Ministério Atitude Barak",
    "tom": "Ab",
    "cifra": "https://www.cifraclub.com.br/ministerio-atitude-barak/maior-prova-de-amor/",
    "obs": "Versão simples: G, C, D, Em e Am, com capotraste na 1ª casa"
  },
  {
    "titulo": "Me Atraiu",
    "artista": "Gabriela Rocha",
    "tom": "G",
    "youtube": "https://www.youtube.com/watch?v=Z6cONvRUFZQ",
    "cifra": "https://www.cifraclub.com.br/gabriela-rocha/me-atraiu/",
    "letra": "https://www.cifraclub.com.br/gabriela-rocha/me-atraiu/letra/"
  },
  {
    "titulo": "Me Derramar",
    "artista": "Vineyard",
    "tom": "G",
    "youtube": "https://www.youtube.com/watch?v=LJyK6vZRFSw",
    "cifra": "https://www.cifraclub.com.br/vineyard/me-derramar/",
    "letra": "https://www.cifraclub.com.br/vineyard/me-derramar/letra/",
    "obs": "Versão simples: G, C, D, Em e Am"
  },
  {
    "titulo": "Me Leva",
    "artista": "Filhos do Homem",
    "tom": "G",
    "youtube": "https://www.youtube.com/watch?v=n59BehDmJtc",
    "cifra": "https://www.cifraclub.com.br/filhos-do-homem/me-leva/",
    "letra": "https://www.cifraclub.com.br/filhos-do-homem/me-leva/letra/",
    "obs": "Versão simples: G, C, D e Am"
  },
  {
    "titulo": "Não Me Envergonharei",
    "artista": "Marine Friesen",
    "tom": "G",
    "youtube": "https://www.youtube.com/watch?v=POfDuq_LeMw",
    "cifra": "https://www.cifraclub.com.br/marine-friesen/nao-me-envergonharei/",
    "letra": "https://www.cifraclub.com.br/marine-friesen/nao-me-envergonharei/letra/",
    "obs": "Versão simples: G, C, D, Em e Am"
  },
  {
    "titulo": "O Meu Coração É Teu",
    "artista": "Igreja Monte Sião",
    "tom": "C",
    "youtube": "https://www.youtube.com/watch?v=PTzBRqxWf0c",
    "cifra": "https://www.cifraclub.com.br/igreja-monte-siao/o-meu-coracao--teu/",
    "letra": "https://www.cifraclub.com.br/igreja-monte-siao/o-meu-coracao--teu/letra/",
    "obs": "Versão simples: C, G, Am e Dm"
  },
  {
    "titulo": "Ousado Amor",
    "artista": "Isaías Saad",
    "tom": "F#",
    "youtube": "https://www.youtube.com/watch?v=ieCmGuySaSc",
    "cifra": "https://www.cifraclub.com.br/isaias-saad/ousado-amor/",
    "letra": "https://www.cifraclub.com.br/isaias-saad/ousado-amor/letra/",
    "obs": "Capotraste na 2ª casa, com acordes na forma de E"
  },
  {
    "titulo": "Quão Grande É o Meu Deus",
    "artista": "Soraya Moraes",
    "tom": "G",
    "youtube": "https://www.youtube.com/watch?v=IT827htf_S8",
    "cifra": "https://www.cifraclub.com.br/soraya-moraes/quao-grande-o-meu-deus/",
    "letra": "https://www.cifraclub.com.br/soraya-moraes/quao-grande-o-meu-deus/letra/"
  },
  {
    "titulo": "Quero Louvar-te",
    "artista": "Flavinho",
    "tom": "F",
    "youtube": "https://www.youtube.com/watch?v=aUMF61kHy0I",
    "cifra": "https://www.cifraclub.com.br/flavinho/quero-louvar-te/",
    "obs": "Versão simples: G, C, D, Em e Am, no tom G"
  },
  {
    "titulo": "Saudade",
    "artista": "Cantor Cristão",
    "tom": "D",
    "youtube": "https://www.youtube.com/watch?v=g07QLQab0uM",
    "cifra": "https://www.cifraclub.com.br/cantor-cristao/saudade/",
    "letra": "https://www.cifraclub.com.br/cantor-cristao/saudade/letra/",
    "obs": "Versão simples: D, G e A"
  },
  {
    "titulo": "Senhor, Te Quero (Eu Te Busco)",
    "artista": "Vineyard",
    "tom": "G",
    "youtube": "https://www.youtube.com/watch?v=8ZylBo6Zv18",
    "cifra": "https://www.cifraclub.com.br/vineyard/senhor-te-quero-in-the-secret/",
    "obs": "Versão simples: G, C, D e Em"
  },
  {
    "titulo": "Teu Santo Nome",
    "artista": "Gabriela Rocha",
    "tom": "G",
    "youtube": "https://www.youtube.com/watch?v=E3Y7sDChX9s",
    "cifra": "https://www.cifraclub.com.br/gabriela-rocha/teu-santo-nome/",
    "letra": "https://www.cifraclub.com.br/gabriela-rocha/teu-santo-nome/letra/",
    "obs": "Versão simples: G, C, D, Em e Am"
  }
];
