# Painel de Despesas

Aplicação web simples para registrar despesas pessoais e acompanhar os gastos em um só lugar. O painel organiza cada lançamento por categoria e atualiza os valores totais conforme as despesas são adicionadas ou removidas.

## Funcionalidades

- Adicionar despesas com título, valor positivo e categoria.
- Validar os campos e informar quando há dados inválidos.
- Exibir os lançamentos com o valor formatado em reais (BRL).
- Consultar o total geral e os totais por categoria.
- Remover uma despesa da lista, atualizando os totais automaticamente.
- Exibir uma mensagem quando ainda não há despesas.
- Adaptar a interface a diferentes tamanhos de tela e ao tema claro ou escuro do sistema.

Categorias disponíveis: Alimento, Transporte, Lazer, Saúde e Outros.

## Tecnologias e ferramentas

- **HTML5** para a estrutura semântica da página.
- **CSS3** para o layout responsivo e os estilos.
- **TypeScript** para os tipos, validação, gerenciamento das despesas e atualização da interface.
- **Vite** para o servidor de desenvolvimento e a geração da versão de produção.
- **npm** para instalar dependências e executar os scripts do projeto.
- **Git e GitHub** para controle de versão e hospedagem do código.

O projeto não utiliza frameworks de interface nem serviços de backend ou banco de dados.

## Requisitos

- Node.js e npm instalados.

## Como executar

No terminal, entre na pasta do projeto e instale as dependências:

```bash
npm install
```

Inicie o servidor local de desenvolvimento:

```bash
npm run dev
```

O Vite exibirá no terminal o endereço local para abrir no navegador.

## Build de produção

Para verificar os tipos TypeScript e gerar os arquivos de produção:

```bash
npm run build
```

Para visualizar localmente a versão gerada:

```bash
npm run preview
```

## Estrutura principal

```text
Projeto_Painel_Despesas/
├── index.html          # Estrutura da aplicação
├── package.json        # Dependências e scripts npm
├── public/             # Arquivos públicos e ícones
└── src/
    ├── main.ts         # Estado, validação e lógica da interface
    ├── style.css       # Estilos e layout responsivo
    └── types.ts        # Tipos e categorias das despesas
```

## Dados

As despesas ficam armazenadas apenas em memória durante o uso da página. Não há persistência: ao recarregar ou fechar a página, os lançamentos são perdidos.
