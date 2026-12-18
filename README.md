<h1 align="center">🎯 Goal Tracker</h1>

<p align="center">
  Um app de terminal para organizar metas pessoais: você cadastra as metas, marca as que já cumpriu, vê quais estão realizadas e quais ainda estão abertas, e apaga as que não quer mais. Tudo fica salvo num arquivo JSON.
</p>

<p align="center">
  <img alt="Prévia do app no terminal: o menu principal, a lista de metas para marcar, as metas realizadas e a tela de deletar metas" src="./readme/banner.jpg" width="100%">
</p>

## 📌 Sobre

Fiz esse projeto em 2024 acompanhando as três aulas da **NLW Pocket: JavaScript**, a edição da Next Level Week da [Rocketseat](https://www.rocketseat.com.br/), na trilha iniciante. A trilha começa do zero, com a lógica de programação e os fundamentos do JavaScript, e termina com um app de metas que roda no terminal com **Node.js**. Nas aulas ele se chama **App de Metas**, por isso é esse o nome que aparece quando o app abre.

| Aula | O que entra no projeto |
|---|---|
| 1 | Lógica de programação, fundamentos do JavaScript (variáveis, escopo, tipos, objetos, arrays e funções) e as anotações da aula |
| 2 | Menu com o `inquirer`, cadastrar metas e listar metas para marcar como concluídas |
| 3 | Metas realizadas e abertas, deletar metas, sistema de mensagens e salvar as metas em um arquivo JSON |

O repositório está organizado assim:

| Pasta / arquivo | O que tem |
|---|---|
| [`index.js`](index.js) | O app de metas |
| [`fundamentos/`](fundamentos/) | Os exercícios da primeira aula, um arquivo para cada assunto |
| [`docs/aula.md`](docs/aula.md) | As anotações dos assuntos vistos nas aulas |
| [`docs/todo.md`](docs/todo.md) | A lista de funcionalidades que guiou o app |

## ✨ Funcionalidades

- **Cadastrar meta**, sem aceitar meta vazia ou repetida
- **Listar metas** e marcar ou desmarcar as concluídas com as setas, o espaço e o Enter
- **Metas realizadas**: mostra só as metas marcadas e quantas são
- **Metas abertas**: mostra só as metas que ainda faltam cumprir
- **Deletar metas**, escolhendo uma ou várias de uma vez
- **Mensagens** no topo da tela avisando o que aconteceu (meta cadastrada, metas deletadas, nenhuma meta selecionada...)
- **Metas salvas** no arquivo `metas.json`, que é carregado de novo quando o app abre

## ▶️ Como executar

Precisa ter o **Node.js** instalado (versão 18 ou mais nova).

```bash
# instalar as dependências
npm install

# abrir o app
npm start
```

Também dá para abrir com `node index.js`. No menu, use as setas para escolher a opção e o Enter para confirmar.

O arquivo `metas.json` é criado sozinho na pasta do projeto na primeira vez que o app roda. Ele não vai para o GitHub (está no `.gitignore`), então cada um começa com a sua lista vazia.

Os exercícios da primeira aula rodam um por um:

```bash
node fundamentos/01-hello-world.js
```

## 🔧 O que eu mudei nesta revisão

Revisei o projeto antes de publicar com a ajuda do **Claude**. Ele me ajudou a revisar o código, encontrar e corrigir os bugs e fazer estas mudanças em relação ao código das aulas, sem mexer na interface do app:

- **O app fechava com erro ao listar ou deletar sem nenhuma meta cadastrada.** O `checkbox` do inquirer não aceita uma lista vazia. Agora aparece a mensagem "Não existem metas cadastradas!" e o menu volta.
- **A dependência estava errada no `package.json`.** Na aula foi instalado o pacote `inquirer`, mas o código usa o `@inquirer/prompts`, que só funcionava porque vinha junto. Agora o `@inquirer/prompts` está declarado direto, na mesma versão usada nas aulas, para a interface continuar igual.
- **O `metas.json` era salvo na pasta de onde o comando era rodado**, e não na pasta do projeto. Abrindo o app de outra pasta, as metas sumiam. Agora o caminho é montado a partir do `index.js`.
- **Metas repetidas atrapalhavam a lista.** Com duas metas iguais, marcar uma só marcava a primeira, e deletar uma apagava as duas. Agora o app avisa quando a meta já foi cadastrada.
- **Meta só com espaços era aceita**; agora os espaços das pontas são tirados antes de conferir se ela está vazia.
- **Um `metas.json` que não tivesse uma lista** (por exemplo, só `{}`) fazia o app quebrar ao cadastrar uma meta; agora ele começa com a lista vazia.
- **Corrigi a mensagem "Meta(s) deleta(s)"** para "Meta(s) deletada(s)" e alguns erros de digitação nas anotações.
- **Organizei o repositório**: os exercícios da primeira aula, que na aula iam sendo apagados do `index.js`, ficaram separados na pasta `fundamentos/`, e as anotações foram para a pasta `docs/`.
- **Atualizei o pacote `tmp`**, usado por dentro do inquirer, que tinha um aviso de segurança no `npm audit`.

## 🛠️ Tecnologias

- JavaScript
- Node.js (com o módulo `fs` para ler e salvar o arquivo)
- [@inquirer/prompts](https://www.npmjs.com/package/@inquirer/prompts) (menus e perguntas no terminal)
- JSON
- Git e GitHub

## 🧠 O que eu aprendi

- O que é um **algoritmo** e as fases para resolver um problema: coletar, processar e apresentar os dados
- A diferença entre `const` e `let`, e entre **variáveis globais e locais** (escopo de bloco)
- Os tipos de dados básicos: **strings**, **numbers** e **booleans**
- Criar **objetos** com atributos e métodos, e acessar e mudar as propriedades deles
- Guardar as metas num **array de objetos** e usar os métodos `push`, `find`, `forEach`, `filter` e `map` (as **Higher Order Functions**)
- Copiar listas com o **spread operator** (`[...metas]`)
- Escrever **arrow functions** e **named functions**
- Repetir o menu com o laço `while(true)` e escolher a ação com `switch`
- Usar condicionais com `if` e operadores de comparação
- Importar módulos com `require` (**CommonJS**) e instalar pacotes com o **npm**
- Criar menus interativos no terminal com o `select`, o `input` e o `checkbox` do **inquirer**
- Usar **funções assíncronas** com `async`/`await` para esperar a resposta do usuário e a leitura do arquivo
- Ler e salvar arquivos com o módulo **fs** (`fs.promises`) e tratar erros com `try`/`catch`
- Transformar os dados com `JSON.parse()` e `JSON.stringify()`
- Limpar o terminal com `console.clear()` para mostrar só a mensagem e o menu
- Fazer commits a cada etapa e publicar o projeto no **GitHub**

## 🙏 Créditos

Esse é um projeto de estudo feito acompanhando as aulas da **NLW Pocket: JavaScript** (trilha iniciante), da [**Rocketseat**](https://www.rocketseat.com.br/). A ideia do app e o código base são do material das aulas.
