<h1 align="center">Casa Aura — Estética Facial & Spa Avançado</h1>

<p align="center">
  <strong>Aplicação web sensorial de estética quiet-luxury com mapa facial anatômico em SVG, compositor de protocolo sob medida, síntese de áudio generativo via Web Audio API e exportação nativa de agenda (.ics).</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React_19-TypeScript_7-149eca?style=flat-square&logo=react" alt="React 19 + TypeScript" />
  <img src="https://img.shields.io/badge/Vite_8-Build_System-646cff?style=flat-square&logo=vite" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Web_Audio_API-Generative_Synth-2c3e35?style=flat-square" alt="Web Audio API" />
  <img src="https://img.shields.io/badge/SVG_Interativo-Mapa_Facial_8_Zonas-b89b6a?style=flat-square" alt="Interactive SVG" />
  <img src="https://img.shields.io/badge/RFC_5545-Exporta%C3%A7%C3%A3o_.ics-000000?style=flat-square" alt="iCalendar .ics" />
</p>

---

## Visão Geral do Projeto

**Casa Aura** é um projeto vitrine de engenharia frontend e direção de arte desenvolvido pela **Alpha Solution** para clínicas de estética avançada e spas de alto padrão. O objetivo técnico do projeto é substituir catálogos estáticos por uma **jornada digital tátil e interativa** que educa o cliente sobre os procedimentos e constrói uma reserva personalizada ponta a ponta:

1. **Portas de Entrada & Trilha Sonora Sintetizada (`EntranceGate` + `ambience.ts`):** recepção em vidro canelado que inicia uma paisagem sonora ambiente gerada matematicamente em tempo real no navegador (**zero arquivos MP3/WAV externos**).
2. **Menu de Rituais & Mapa Facial Anatômico em SVG (`RitualMenu` + `art.tsx`):** exploração de 8 procedimentos faciais conectada a uma ilustração vetorial do rosto que ilumina instantaneamente as zonas anatômicas tratadas (*Testa*, *Olhar*, *Nariz*, *Maçãs do rosto*, *Lábios*, *Queixo*, *Contorno* e *Pescoço*).
3. **Montador de Protocolo & Linha do Tempo (`ProtocolBuilder`):** compositor interativo que combina um ritual principal a um cuidado complementar (com **20% de desconto automático**), calculando duração total e gerando o cronograma minuto a minuto da visita.
4. **Hospitalidade Digital, Home Care & Reserva (`WelcomeTray`, `HomeCare`, `BookingWizard`):** escolha prévia do chá/infusão de boas-vindas, adição de dermocosméticos à sacola, seleção de unidade em São Paulo e geração instantânea do convite de calendário (`.ics`).

---

## Arquitetura da Aplicação

```mermaid
flowchart TB
  subgraph State["Gerenciamento de Estado Centralizado (src/state/booking.tsx)"]
    CTX["BookingProvider (useReducer + Seletores Memoizados)"]
    CART["Sacola Unificada: Rituais | Protocolos (-20%) | Home Care | Diagnóstico Cortesia | Bebida"]
  end

  subgraph Experience["Camada Sensorial & Utilitários"]
    AUD["Ambience Engine (Web Audio API: Acorde D6/9 + Ruído Rosa + Reverb 4.5s)"]
    REV["useReveal Hook (IntersectionObserver para Transições Editoriais)"]
    ICS["Gerador iCalendar RFC 5545 (src/lib/ics.ts -> Download .ics)"]
  end

  subgraph Sections["Fluxo da Interface (src/components/)"]
    GATE["EntranceGate (Portas de Vidro Canelado + Opt-in de Áudio)"]
    HDR["Header (Controle de Áudio + Contador da Sacola)"]
    HERO["Hero (Apresentação Editorial + Diagnóstico de Cortesia)"]
    MENU["RitualMenu (8 Rituais + Mapa Facial SVG de 8 Zonas + Pacotes 1/3/5 Sessões)"]
    PROT["ProtocolBuilder (Objetivo + Complementar -20% + Timeline da Visita)"]
    TRAY["WelcomeTray (Escolha Prévia da Infusão/Chá de Chegada)"]
    HC["HomeCare (Vitrine de Dermocosméticos Autora)"]
    UNT["Units (Unidades Jardins, Pinheiros e Higienópolis)"]
    WIZ["BookingWizard (Checkout de Reserva em Etapas + Exportação .ics)"]
  end

  GATE -->|Ativa| AUD
  HDR <--> AUD
  MENU & PROT & TRAY & HC & UNT & HERO --> CTX
  CTX --> CART --> WIZ --> ICS
```

---

## Estrutura de Pastas e Módulos

```text
estudio/
├── index.html                        # Shell HTML e metadados da Casa Aura
├── package.json                      # Scripts e dependências (React 19, Vite 8, TypeScript 7, Fontsource)
├── vite.config.ts                    # Configuração do bundler Vite
├── netlify.toml                      # Configuração de build e cabeçalhos de deploy estático
├── tsconfig.json                     # Configuração TypeScript estrita
├── public/
│   └── favicon.svg                   # Monograma vetorial da Casa Aura
└── src/
    ├── main.tsx                      # Ponto de entrada React 19 + importação de fontes auto-hospedadas
    ├── App.tsx                       # Composição das seções envolvidas pelo BookingProvider
    ├── styles/
    │   └── app.css                   # Design System Quiet-Luxury (linho #F6F2EB, sálvia #2C3E35, ouro champanhe)
    ├── data/
    │   └── catalog.ts                # Catálogo tipado: 8 rituais, 8 zonas faciais, complementos, chás, produtos e unidades
    ├── state/
    │   └── booking.tsx               # Contexto e reducer da reserva (cálculo de pacotes, descontos e duração total)
    ├── lib/
    │   ├── ambience.ts               # Sintetizador generativo em Web Audio API (pad harmônico, água e sinos com reverb)
    │   ├── ics.ts                    # Construtor de arquivo VCALENDAR/VEVENT (.ics) compatível com Google/Apple Calendar
    │   ├── format.ts                 # Formatação de moeda (BRL), duração em horas/minutos e datas ISO
    │   └── hooks.ts                  # Hook useReveal baseado em IntersectionObserver
    └── components/
        ├── EntranceGate.tsx          # Portas deslizantes de entrada com inicialização segura do AudioContext
        ├── Header.tsx                # Navegação fixa com toggle da trilha ambiente e abertura do assistente de reserva
        ├── Hero.tsx                  # Abertura editorial com gatilho para diagnóstico de pele cortesia
        ├── RitualMenu.tsx            # Seletor de rituais sincronizado ao mapa facial SVG e pacotes de sessões
        ├── ProtocolBuilder.tsx       # Compositor de protocolo personalizado com cálculo de timeline e desconto de 20%
        ├── WelcomeTray.tsx           # Seleção da bebida de boas-vindas vinculada ao agendamento
        ├── HomeCare.tsx              # Catálogo de produtos dermocosméticos integrados à mesma sacola
        ├── Units.tsx                 # Apresentação das 3 unidades em São Paulo com pré-seleção no wizard
        ├── BookingWizard.tsx         # Modal multi-etapas (Itens -> Unidade/Data/Profissional -> Dados -> Confirmação .ics)
        ├── art.tsx                   # Ilustrações vetoriais autorais e Mapa Facial Anatômico interativo em SVG
        ├── Modal.tsx                 # Componente base de diálogo acessível com bloqueio de scroll e tecla Esc
        ├── SectionHeading.tsx        # Cabeçalho padronizado de seção editorial
        ├── Toast.tsx                 # Notificações flutuantes com atalho direto para abrir a reserva
        └── Footer.tsx                # Rodapé institucional
```

---

## Decisões Técnicas e Destaques de Engenharia

### 1. Síntese de Áudio Generativo Puro (`src/lib/ambience.ts`)
Em vez de carregar arquivos MP3 pesados que sofrem com cortes de loop e aumentam o tempo de carregamento, a trilha sonora da Casa Aura é **100% sintetizada em tempo real via Web Audio API**:
- **Pad Harmônico Respirante:** 6 notas formando um acorde aberto de Ré maior com 9ª e 6ª (`146.83 Hz` a `440.0 Hz`), cada uma com 2 osciladores levemente desafinados (`-4` e `+4 cents`) modulados por LFOs independentes de baixíssima frequência (`0.04 Hz+`).
- **Textura de Água e Sinos Esparsos:** buffer de ruído rosa filtrado por `BiquadFilterNode` (*bandpass* em `650 Hz`) e disparador estocástico de sinos harmônicos a cada 5–12 segundos.
- **Reverb de Convolução Sintético:** resposta ao impulso estéreo de `4.5 segundos` calculada com decaimento exponencial no próprio `AudioContext`, com suspensão automática do contexto quando pausado para zerar o uso de CPU.

### 2. Mapa Facial Anatômico Sincronizado (`RitualMenu.tsx` + `art.tsx`)
Cada ritual em `src/data/catalog.ts` declara um array tipado de zonas anatômicas (`Zone[]`: `testa`, `olhos`, `nariz`, `macas`, `labios`, `queixo`, `mandibula`, `pescoco`). Ao selecionar qualquer ritual ou passar o cursor sobre uma zona do rosto, o SVG vetorial destaca as regiões correspondentes e filtra os detalhes técnicos (*tempo de sessão*, *nível de conforto 1–5*, *tempo de recuperação* e *especialista responsável*).

### 3. Máquina de Estado Unificada para Serviços + Produtos (`src/state/booking.tsx`)
O `BookingProvider` utiliza `useReducer` com união discriminada (`CartItem`) para combinar em uma única reserva:
- **Rituais avulsos ou pacotes** (aplicando multiplicadores de `-12%` para 3 sessões e `-18%` para 5 sessões);
- **Protocolos sob medida** (aplicando `COMPLEMENT_DISCOUNT = 0.20` sobre o procedimento complementar e somando as durações);
- **Diagnóstico de pele cortesia** (garantindo unicidade por visita) e **Bebida de boas-vindas**;
- **Produtos Home Care** (com incremento/decremento de quantidade e remoção automática ao chegar a zero).

### 4. Exportação Nativa de Calendário RFC 5545 (`src/lib/ics.ts`)
Ao concluir a reserva no `BookingWizard`, a função `buildIcs()` gera no próprio cliente um arquivo `.ics` válido (`BEGIN:VCALENDAR` / `BEGIN:VEVENT`) contendo o código da reserva, endereço da unidade escolhida, lista de procedimentos, bebida de recepção e duração total calculada, permitindo adicionar o compromisso diretamente ao Google Calendar, Apple Calendar ou Outlook.

---

## Como Executar Localmente

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento (Vite HMR)
npm run dev

# 3. Validar tipos TypeScript e gerar build de produção
npm run build

# 4. Visualizar build de produção localmente
npm run preview
```

---

## Autor & Contato

Desenvolvido por **Allan Gomes** (**Alpha Solution**).
- GitHub: [@Allan2101](https://github.com/Allan2101)
