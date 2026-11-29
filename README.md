# EcoGestão — Site Institucional (Caridade - CE)

Site institucional do **EcoGestão**, projeto social de educação ambiental hídrica e energética em Caridade (CE), desenvolvido com foco em leitura rápida, acessibilidade e facilidade de uso no celular.

## Estrutura de pastas

```text
ecogestao/
├── index.html                   # Páginas (#inicio, #troca, #doacao, #dicas)
├── config.json                  # Dados editáveis pela equipe (datas, locais, links e números)
├── abrir-site.bat               # Atalho no Windows para iniciar http://localhost:8080 e abrir no navegador
├── iniciar-servidor.ps1         # Servidor HTTP local em PowerShell (sem dependências externas)
├── README.md                    # Instruções de uso, edição e publicação
├── css/
│   └── styles.css               # Identidade visual, responsividade e transições
├── js/
│   └── app.js                   # Roteamento por hash, cabeçalho dinâmico, checklist, FAQ e config.json
└── assets/
    ├── logo.svg                 # Logo oficial do EcoGestão em vetor
    ├── logo-watermark.svg       # Marca d'água diagonal suave para fundos claros
    ├── hero-caridade.jpg        # Foto aérea de Caridade (página inicial)
    ├── hero-dicas.jpg           # Foto de copas de árvores (página de dicas)
    ├── agua.jpg                 # Textura de água (rodapé)
    └── illustrations/           # Ilustrações SVG (passos, recompensas, cesta básica e dicas)
```

---

## Como rodar localmente

Por ser um site 100% estático (HTML, CSS e JavaScript), basta servir a pasta por um servidor HTTP local para que o navegador carregue corretamente o arquivo `config.json`:

- **Windows (mais rápido, sem instalar nada):** dê um duplo clique em **`abrir-site.bat`**. Ele inicia o servidor local em `http://localhost:8080/` e abre o site automaticamente no navegador (também funciona com o comando `F5` / `Launch Chrome against localhost` do VS Code enquanto a janela do servidor estiver aberta).
- **VS Code (alternativa):** instale a extensão **Live Server**, clique com o botão direito em `index.html` e selecione **Open with Live Server**.
- **Com Python:**
  ```bash
  python -m http.server 8000
  ```
  Depois acesse `http://localhost:8000` no navegador.
- **Com Node.js:**
  ```bash
  npx serve .
  ```

---

## Como editar o `config.json` (sem mexer no código)

Abra o arquivo `config.json` em qualquer editor de texto (Bloco de Notas, VS Code etc.) e atualize os valores mantendo as aspas e vírgulas:

```json
{
  "whatsapp": "5585999999999",
  "google_forms_doacao_url": "https://forms.gle/SEU-LINK-AQUI",
  "data_proxima_doacao": "15 de dezembro de 2026",
  "local_doacao": "Praça Matriz de Caridade",
  "data_proxima_troca": "20/12/2026",
  "local_troca": "Escola Municipal Centro",
  "horario_troca": "08h às 12h",
  "estatisticas": {
    "kg_reciclaveis": "320",
    "redutores_entregues": "85",
    "lampadas_entregues": "140",
    "cestas_doadas": "45"
  }
}
```

### Guia de cada campo

- **`whatsapp`**: número com DDI `55` + DDD + número, apenas dígitos (ex.: `"5585999999999"`). Atualiza automaticamente os botões **Quero participar** (menu) e **Quero trocar** (página Sistema de troca), além do contato de dúvidas na página Doação.
- **`google_forms_doacao_url`**: link completo do Google Forms (começando com `https://`) usado no botão **Quero participar** da página **Doação**.
- **`data_proxima_doacao`** e **`local_doacao`**: data e endereço exibidos no aviso da próxima entrega de cestas básicas (página inicial e página Doação).
- **`data_proxima_troca`**: aceita datas como `"20/12/2026"` ou `"20 de dezembro"`. O site separa automaticamente o **Dia** e o **Mês** nos cartões da seção **Ponto de coleta**. Enquanto estiver como `"A definir"`, ambos os cartões mostram `"A definir"`.
- **`local_troca`** e **`horario_troca`**: local e horário exibidos na seção **Ponto de coleta**.
- **`estatisticas`**: totais exibidos na página inicial (`kg_reciclaveis`, `redutores_entregues`, `lampadas_entregues`, `cestas_doadas`). Enquanto não preenchidos, permanecem em `"00"`.

---

## Como acompanhar os cadastros de doação (Google Forms)

1. Crie o formulário de cadastro no **Google Forms** com os campos desejados (ex.: nome completo do responsável, telefone/WhatsApp, bairro/localidade em Caridade, número de moradores na casa e observações).
2. Copie o link de compartilhamento (`https://forms.gle/...`) e cole no campo `google_forms_doacao_url` do arquivo `config.json`.
3. Para visualizar ou exportar os cadastros recebidos, abra o formulário no Google Forms com a conta da equipe do EcoGestão, acesse a aba **Respostas** e clique no ícone do **Google Planilhas** para acompanhar a lista organizada em tempo real.
