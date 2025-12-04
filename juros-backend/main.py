from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from controllers.juros_controller import router as juros_router

app = FastAPI(title="Calculadora de Juros API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(juros_router, prefix="/api", tags=["juros"])

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

