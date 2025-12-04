Sistema completo para cálculo de juros com multa diária de 2,5%, desenvolvido com backend em Python (FastAPI) e frontend em Next.js, React e TypeScript.

## Arquitetura do Backend

O backend segue a arquitetura MVC com as seguintes camadas:

- **Endpoint** → `controllers/juros_controller.py`
- **Controller** → Recebe requisições e valida dados
- **Service** → `services/juros_service.py` (regras de negócio)
- **Repository** → `repositories/juros_repository.py` (CRUD)


## Funcionalidades

- Cálculo de juros com multa de 2,5% ao dia
- Interface moderna e responsiva
- Validação de dados
- Exibição detalhada dos resultados

## API Endpoints

## Documentação da API

Quando o backend estiver rodando, acesse:
- Swagger UI: `http://localhost:8000/docs`