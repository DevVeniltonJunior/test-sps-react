# test-sps-react

Projeto de exemplo em React para gestão de usuários, com autenticação, cadastro, edição, exclusão e paginação responsiva.

## Funcionalidades
- Login e logout de usuários
- Listagem paginada de usuários
- Cadastro, edição e exclusão de usuários
- Modal de confirmação para exclusão
- Interface responsiva e tema escuro moderno

## Tecnologias
- React
- React Router
- CSS customizado (sem frameworks)

## Como rodar o projeto

1. Instale as dependências:
	```bash
	npm install
	```

2. Configure a URL da API no arquivo `src/config.js` (variável `API_URL`).

3. Inicie o projeto:
	```bash
	npm start
	```
	O app estará disponível em `http://localhost:3000`.

## Como testar

1. Certifique-se de que a API backend está rodando e acessível pela URL configurada.
2. Faça login com um usuário válido.
3. Teste as operações de adicionar, editar e excluir usuários.
4. Verifique a responsividade acessando pelo navegador do celular ou redimensionando a janela.

## Observações
- O projeto utiliza uma paleta de cores escura e moderna.
- O layout é adaptado para desktop e mobile.