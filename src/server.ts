import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { prisma } from "./connection";
import router from "./router";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";

dotenv.config();
const app = express();
app.use(express.json());
app.use(
  cors({
    origin: '*',
    exposedHeaders: ['Access-Token'],
  }),
);

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Template API',
      version: '1.0.0',
      description: 'Documentação da API do Template Back-end Node.js',
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT ?? 3000}`,
        description: 'Local server',
      },
    ],
    components: {
      securitySchemes: {
        AccessToken: {
          type: 'apiKey',
          in: 'header',
          name: 'Access-Token',
          description: 'JWT enviado no header Access-Token',
        },
      },
    },
  },
  apis: [
    './src/controllers/*.ts',
  ],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/docs-json', (_req, res) => {
  res.json(swaggerSpec);
});

app.use(router);

async function startServer() {
  try{
    app.listen({ host: "0.0.0.0", port: process.env.PORT ?? 3000 }, async () => {
      console.log(`Server up ${process.env.PORT}`);
    });
  } catch (error) {
    console.error("Erro ao conectar no banco de dados:", error);
    process.exit(1);
  }
}

//Este é com a conexão com o banco de dados
// async function startServer() {
//   try{
//     app.listen({ host: "0.0.0.0", port: process.env.PORT ?? 3000 }, async () => {
//       await prisma.$connect();
//       console.log(`Server up ${process.env.PORT}`);
//     });
//   } catch (error) {
//     console.error("Erro ao conectar no banco de dados:", error);
//     process.exit(1);
//   }
// }

startServer();