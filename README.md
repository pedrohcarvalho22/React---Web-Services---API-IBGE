# Estados Brasileiros - API IBGE com React

Projeto desenvolvido como atividade acadêmica do curso de Ciência da Computação do IFMG, com o objetivo de praticar o consumo de Web Services utilizando React e a API do IBGE.

## Sobre o projeto

A aplicação realiza uma consulta à API do IBGE para obter os estados brasileiros e exibir seus nomes e respectivas siglas em uma página web.

Os dados são recebidos em formato JSON e apresentados dinamicamente na tela utilizando os recursos do React.

## Funcionalidades

- **Consulta à API:** busca os estados brasileiros utilizando a API do IBGE.
- **Exibição dos estados:** apresenta o nome e a sigla de cada estado.
- **Ordenação:** os estados são recebidos em ordem alfabética.
- **Carregamento:** exibe uma mensagem enquanto os dados estão sendo buscados.

## Tecnologias utilizadas

- React
- JavaScript
- HTML5
- CSS3
- Vite
- API do IBGE (Web Services)

## Conceitos praticados

- Consumo de APIs utilizando `fetch()`.
- Requisições HTTP.
- Conversão de respostas para JSON com `response.json()`.
- Promises e encadeamento com `.then()`.
- Hooks `useState` e `useEffect`.
- Armazenamento e atualização de estados no React.
- Renderização de listas utilizando `map()`.
- Componentes React.

## Como executar

1. Faça o download ou clone este repositório.
2. Abra a pasta do projeto no terminal.
3. Instale as dependências:

```bash
npm install
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

5. Acesse o endereço indicado no terminal pelo navegador.

É necessário ter conexão com a internet para consultar a API do IBGE.

## Organização dos arquivos

```text
api-estados-react/
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
└── .gitignore
```

## API utilizada

[API de Localidades do IBGE](https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome)

## Observação

Os dados dos estados são obtidos diretamente da API do IBGE durante a execução da aplicação. Portanto, é necessário ter conexão com a internet para visualizar a lista.

Link de acesso no Netlify: https://react-webservices-api-ibge1.netlify.app/

---

Desenvolvido como atividade acadêmica do curso de Ciência da Computação - IFMG.
