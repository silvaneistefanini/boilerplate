#!/usr/bin/env node
/**
 * @fileoverview CLI para geração automática de módulos.
 *
 * Decisão arquitetural: Automatiza a criação de módulos seguindo
 * o padrão do projeto, garantindo consistência e velocidade.
 *
 * Uso: node scripts/generate-module.js <nome-do-modulo>
 * Exemplo: node scripts/generate-module.js user
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const moduleName = process.argv[2];

if (!moduleName) {
    console.error("❌ Uso: node scripts/generate-module.js <nome-do-modulo>");
    process.exit(1);
}

const basePath = path.join(__dirname, "..", "src", "modules", moduleName);

if (fs.existsSync(basePath)) {
    console.error(`❌ Módulo "${moduleName}" já existe.`);
    process.exit(1);
}

const className = moduleName.charAt(0).toUpperCase() + moduleName.slice(1);

const files = {
    [`domain/${className}Entity.js`]: `/**
 * @fileoverview Entidade de domínio ${className}.
 */

export class ${className}Entity {
  constructor(data) {
    Object.assign(this, data);
  }
}
`,
    [`dto/${className}Dto.js`]: `/**
 * @fileoverview DTO do módulo ${className}.
 */

import { z } from 'zod';

export const ${moduleName}CreateSchema = z.object({
  // Adicione seus campos aqui
});

export const ${moduleName}UpdateSchema = ${moduleName}CreateSchema.partial();

export class ${className}ResponseDto {
  constructor(data) {
    Object.assign(this, data);
  }
}
`,
    [`validators/${className}Validator.js`]: `/**
 * @fileoverview Validador do módulo ${className}.
 */

import { validateSchema } from '../../../core/validation/schemaValidator.js';
import { ${moduleName}CreateSchema, ${moduleName}UpdateSchema } from '../dto/${className}Dto.js';

export function validateCreate(data) {
  return validateSchema(${moduleName}CreateSchema, data);
}

export function validateUpdate(data) {
  return validateSchema(${moduleName}UpdateSchema, data);
}
`,
    [`mapper/${className}Mapper.js`]: `/**
 * @fileoverview Mapper do módulo ${className}.
 */

import { ${className}Entity } from '../domain/${className}Entity.js';
import { ${className}ResponseDto } from '../dto/${className}Dto.js';

export function toResponseDto(entity) {
  return new ${className}ResponseDto(entity);
}

export function toEntity(raw) {
  return new ${className}Entity(raw);
}
`,
    [`repository/${className}Repository.js`]: `/**
 * @fileoverview Repository do módulo ${className}.
 */

import { IRepository } from '../../../core/interfaces/IRepository.js';

export class ${className}Repository extends IRepository {
  // Implemente os métodos do repository aqui
  async findAll(options = {}) { throw new Error('Not implemented'); }
  async findById(id) { throw new Error('Not implemented'); }
  async create(data) { throw new Error('Not implemented'); }
  async update(id, data) { throw new Error('Not implemented'); }
  async delete(id) { throw new Error('Not implemented'); }
  async count(filter = {}) { throw new Error('Not implemented'); }
}
`,
    [`service/${className}Service.js`]: `/**
 * @fileoverview Service do módulo ${className}.
 */

import { ${className}Repository } from '../repository/${className}Repository.js';

export class ${className}Service {
  constructor({ repository = new ${className}Repository() } = {}) {
    this.repository = repository;
  }

  // Implemente seus métodos de negócio aqui
}
`,
    [`controller/${className}Controller.js`]: `/**
 * @fileoverview Controller do módulo ${className}.
 */

import { ${className}Service } from '../service/${className}Service.js';
import { asyncHandler } from '../../../core/middleware/asyncHandler.js';
import { createSuccessResponse } from '../../../core/response/ApiResponse.js';

export class ${className}Controller {
  constructor({ service = new ${className}Service() } = {}) {
    this.service = service;
    // Bind dos métodos para asyncHandler
    this.findAll = asyncHandler(this.findAll.bind(this));
    this.findById = asyncHandler(this.findById.bind(this));
    this.create = asyncHandler(this.create.bind(this));
    this.update = asyncHandler(this.update.bind(this));
    this.delete = asyncHandler(this.delete.bind(this));
  }

  async findAll(req, res) {
    const result = await this.service.findAll(req.query);
    return res.status(200).json(createSuccessResponse(result));
  }

  async findById(req, res) {
    const result = await this.service.findById(req.params.id);
    return res.status(200).json(createSuccessResponse(result));
  }

  async create(req, res) {
    const result = await this.service.create(req.body);
    return res.status(201).json(createSuccessResponse(result, 'Criado'));
  }

  async update(req, res) {
    const result = await this.service.update(req.params.id, req.body);
    return res.status(200).json(createSuccessResponse(result, 'Atualizado'));
  }

  async delete(req, res) {
    await this.service.delete(req.params.id);
    return res.status(204).send();
  }
}
`,
    [`routes/${className}Routes.js`]: `/**
 * @fileoverview Rotas do módulo ${className}.
 */

import { Router } from 'express';
import { ${className}Controller } from '../controller/${className}Controller.js';

const router = Router();
const controller = new ${className}Controller();

router.get('/', controller.findAll);
router.get('/:id', controller.findById);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);

export default router;
`,
    [`events/${className}Events.js`]: `/**
 * @fileoverview Eventos do módulo ${className}.
 */

export const ${className}Events = {
  ${moduleName.toUpperCase()}_CREATED: '${moduleName}:created',
  ${moduleName.toUpperCase()}_UPDATED: '${moduleName}:updated',
  ${moduleName.toUpperCase()}_DELETED: '${moduleName}:deleted',
};
`,
    [`middleware/index.js`]: `/**
 * @fileoverview Middlewares do módulo ${className}.
 */

export {};
`,
    [`index.js`]: `export { ${className}Entity } from './domain/${className}Entity.js';
export { ${className}ResponseDto, ${moduleName}CreateSchema, ${moduleName}UpdateSchema } from './dto/${className}Dto.js';
export { validateCreate, validateUpdate } from './validators/${className}Validator.js';
export { toResponseDto, toEntity } from './mapper/${className}Mapper.js';
export { ${className}Repository } from './repository/${className}Repository.js';
export { ${className}Service } from './service/${className}Service.js';
export { ${className}Controller } from './controller/${className}Controller.js';
export { default as ${moduleName}Routes } from './routes/${className}Routes.js';
export { ${className}Events } from './events/${className}Events.js';
`,
};

// Criar diretórios
const dirs = [
    "domain",
    "dto",
    "validators",
    "mapper",
    "repository",
    "service",
    "controller",
    "routes",
    "events",
    "middleware",
];

dirs.forEach((dir) => {
    fs.mkdirSync(path.join(basePath, dir), { recursive: true });
});

// Criar arquivos
Object.entries(files).forEach(([filePath, content]) => {
    fs.writeFileSync(path.join(basePath, filePath), content);
});

/**
 * Informações referente a criação de modulos
 */
console.log(`✅ Módulo "${moduleName}" gerado com sucesso!`);
console.log(`📁 Localização: src/modules/${moduleName}/`);
console.log("");
console.log("Próximos passos:");
console.log(`  1. Importe as rotas em src/routes/index.js:`);
console.log(
    `     import { ${moduleName}Routes } from '../modules/${moduleName}/routes/${className}Routes.js';`,
);
console.log(`     router.use('/${moduleName}s', ${moduleName}Routes);`);
console.log(`  2. Implemente os métodos do repository`);
console.log(`  3. Adicione lógica de negócio ao service`);
console.log(`  4. Defina os schemas Zod em dto/${className}Dto.js`);
