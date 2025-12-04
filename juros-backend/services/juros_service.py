from datetime import date
from typing import Dict
from repositories.juros_repository import JurosRepository


class JurosService:
    def __init__(self):
        self.repository = JurosRepository()
        self.MULTA_DIARIA = 0.025

    def calcular_juros(self, valor: float, data_vencimento: str) -> Dict:
        if valor <= 0:
            raise ValueError("O valor deve ser maior que zero")
        
        try:
            data_venc = date.fromisoformat(data_vencimento)
        except ValueError:
            raise ValueError("Data de vencimento inválida. Use o formato YYYY-MM-DD")
        
        data_atual = date.today()
        dias_atraso = (data_atual - data_venc).days
        
        if dias_atraso <= 0:
            return {
                "valor_original": valor,
                "data_vencimento": data_vencimento,
                "dias_atraso": 0,
                "multa_diaria": self.MULTA_DIARIA,
                "valor_juros": 0.0,
                "valor_total": valor
            }
        
        valor_juros = valor * self.MULTA_DIARIA * dias_atraso
        valor_total = valor + valor_juros
        
        resultado = {
            "valor_original": valor,
            "data_vencimento": data_vencimento,
            "dias_atraso": dias_atraso,
            "multa_diaria": self.MULTA_DIARIA,
            "valor_juros": round(valor_juros, 2),
            "valor_total": round(valor_total, 2)
        }
        
        self.repository.salvar_calculo(resultado)
        
        return resultado

