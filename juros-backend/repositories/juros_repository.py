from typing import Dict, List
from datetime import datetime


class JurosRepository:
    def __init__(self):
        self._calculos: List[Dict] = []
    
    def salvar_calculo(self, calculo: Dict) -> Dict:
        calculo_completo = {
            **calculo,
            "timestamp": datetime.now().isoformat()
        }
        self._calculos.append(calculo_completo)
        return calculo_completo

