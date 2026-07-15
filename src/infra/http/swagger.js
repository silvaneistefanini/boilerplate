/**
 * @fileoverview Configuração do Swagger/OpenAPI para documentação da API.
 */

import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

import env from "../../config/env.js";

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "API Backend Boilerplate",
            version: "1.0.0",
            description: "Documentação da API do Backend Boilerplate",
            contact: {
                name: "Suporte da API",
                url: "https://github.com",
            },
        },
        servers: [
            {
                url: `${env.APP_URL}${env.API_PREFIX}/${env.API_VERSION}`,
                description: "Servidor da API",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
                apiKey: {
                    type: "apiKey",
                    in: "header",
                    name: "x-api-key",
                },
            },
        },
    },
    apis: ["./src/modules/*/routes/*.js"],
};

const specs = swaggerJsdoc(options);

/**
 * Configura o Swagger UI no Express app.
 * @param {import('express').Application} app
 */
export function setupSwagger(app) {
    app.use(`${env.API_PREFIX}/${env.API_VERSION}/docs`, swaggerUi.serve, swaggerUi.setup(specs));
}
