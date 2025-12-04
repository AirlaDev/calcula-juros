from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.juros_service import JurosService

router = APIRouter()
service = JurosService()


class JurosRequest(BaseModel):
    valor: float
    data_vencimento: str


class JurosResponse(BaseModel):
    valor_original: float
    data_vencimento: str
    dias_atraso: int
    multa_diaria: float
    valor_juros: float
    valor_total: float


@router.post("/calcular-juros", response_model=JurosResponse)
async def calcular_juros(request: JurosRequest):
    try:
        resultado = service.calcular_juros(
            valor=request.valor,
            data_vencimento=request.data_vencimento
        )
        return resultado
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erro interno: {str(e)}")

