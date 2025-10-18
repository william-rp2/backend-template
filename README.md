# Template Back-end Node.js

Template de projeto back-end com autenticação JWT e exemplos de rotas utilizando Node.js, Express e Prisma.

## Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn
- Banco de dados configurado (verifique o arquivo .env)

## Instalação

### Passo 1: Instalar dependências
```bash
npm install
```

### Passo 2: Gerar configurações do Prisma
```bash
npm run generate
```
Este comando gera o cliente Prisma baseado no schema do banco de dados

### Passo 3: Iniciar o servidor
```bash
npm run dev
```

O servidor estará rodando em http://localhost:3000

---

## Testando a API no Postman

### Passo 1: Criar um usuário

**Como fazer no Postman:**
1. Crie uma nova requisição do tipo POST
2. Cole a URL abaixo
3. Vá em Body → raw → JSON
4. Cole o JSON abaixo
5. Clique em Send

**Requisição:**
```
POST http://localhost:3000/exemple/create
Content-Type: application/json
```

**Body (JSON):**
```json
{
    "email": "teste@teste.com",
    "password": "123456"
}
```

**Resultado esperado:**
- Status: 201 Created
- Resposta: Usuário criado com sucesso

---

### Passo 2: Fazer login

**Como fazer no Postman:**
1. Crie uma nova requisição do tipo GET
2. Cole a URL abaixo
3. Clique em Send
4. IMPORTANTE: Vá na aba Headers da resposta (não no Body!)
5. Procure pelo header chamado Access-Token
6. Copie o valor do token - você vai precisar dele no próximo passo!

**Requisição:**
```
GET http://localhost:3000/exemple/login?email=teste@teste.com&password=123456
```

**Resultado esperado:**
- Status: 200 OK
- O token vem no HEADER da resposta, não no body!
- Header: Access-Token (JWT token)

**Exemplo de token:**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJwYXJhbWV0cm8iOiJ0ZXN0ZUB0ZXN0ZS5jb20iLCJpYXQiOjE3NjA3MzE1OTEsImV4cCI6MTc2MDgxNzk5MX0.kaOgykEzF7G9Fs2gCUWb2Q4rnBFjliGpwhgJuPMyRDk
```

---

### Passo 3: Testar rota protegida (com autenticação)

**Como fazer no Postman:**
1. Crie uma nova requisição do tipo GET
2. Cole a URL abaixo
3. Vá na aba Headers
4. Adicione um novo header:
   - Key: Access-Token
   - Value: Cole o token que você copiou do login
5. Clique em Send

**Requisição:**
```
GET http://localhost:3000/exemple/param/nome-teste
```

**Headers:**
```
Access-Token: seu-token-aqui
```

Substitua seu-token-aqui pelo token que você copiou no Passo 2

**Resultado esperado:**
- Status: 200 OK
- Resposta: Dados com o parâmetro nome-teste

---

## Importando cURLs no Postman

Na raiz do projeto existe um arquivo curls.txt com todos os exemplos. Para importar:

1. Abra o Postman
2. Clique em Import
3. Selecione Raw text
4. Cole o conteúdo do arquivo curls.txt
5. Clique em Import

---

## Funcionalidades demonstradas

Este template inclui exemplos de:

- Query params - Passagem de parâmetros via URL query string
- Route params - Passagem de parâmetros na rota
- Middleware de autenticação - Validação de token JWT nas rotas protegidas
- Autenticação JWT - Login e geração de tokens
- Integração com Prisma ORM - Gerenciamento de banco de dados

---

## Scripts disponíveis

Verifique o package.json para todos os scripts. Principais:
```bash
npm run dev        # Inicia o servidor em modo desenvolvimento
npm run generate   # Gera o cliente Prisma
```

---

## Notas importantes

- A documentação Swagger ainda não foi implementada
- O token JWT expira após 24 horas (verifique a configuração no código)
- Certifique-se de configurar as variáveis de ambiente no arquivo .env
- O token sempre vem no header da resposta, nunca no body!

---

## Troubleshooting

### Erro: Token inválido ou Unauthorized
- Verifique se você copiou o token corretamente do header do login
- Certifique-se de que o header se chama Access-Token (com hífen)
- Verifique se o token não expirou (válido por 24h)

### Erro: Prisma Client not generated
- Execute: npm run generate

### Erro: Port 3000 already in use
- Outro processo está usando a porta 3000
- Mude a porta no código ou finalize o outro processo

---

**Dica:** Para uma experiência completa, siga os 3 passos na ordem: Criar usuário → Login → Testar rota protegida

**Dúvidas?** Verifique os exemplos no arquivo curls.txt ou consulte o código fonte.