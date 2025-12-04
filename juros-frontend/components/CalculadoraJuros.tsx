'use client'

import { useState } from 'react'
import axios from 'axios'
import styles from './CalculadoraJuros.module.css'

interface JurosResponse {
  valor_original: number
  data_vencimento: string
  dias_atraso: number
  multa_diaria: number
  valor_juros: number
  valor_total: number
}

export default function CalculadoraJuros() {
  const [valor, setValor] = useState<string>('')
  const [dataVencimento, setDataVencimento] = useState<string>('')
  const [resultado, setResultado] = useState<JurosResponse | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [erro, setErro] = useState<string>('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErro('')
    setResultado(null)
    setLoading(true)

    try {
      const response = await axios.post<JurosResponse>(
        'http://localhost:8000/api/calcular-juros',
        {
          valor: parseFloat(valor),
          data_vencimento: dataVencimento,
        }
      )
      setResultado(response.data)
    } catch (error: any) {
      setErro(
        error.response?.data?.detail || 'Erro ao calcular juros. Tente novamente.'
      )
    } finally {
      setLoading(false)
    }
  }

  const formatarMoeda = (valor: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(valor)
  }

  const formatarData = (data: string) => {
    return new Date(data + 'T00:00:00').toLocaleDateString('pt-BR')
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Calculadora de Juros</h1>
        <p className={styles.subtitle}>
          Calcule os juros com multa de 2,5% ao dia
        </p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="valor" className={styles.label}>
              Valor Original (R$)
            </label>
            <input
              type="number"
              id="valor"
              step="0.01"
              min="0.01"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              className={styles.input}
              placeholder="0.00"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="dataVencimento" className={styles.label}>
              Data de Vencimento
            </label>
            <input
              type="date"
              id="dataVencimento"
              value={dataVencimento}
              onChange={(e) => setDataVencimento(e.target.value)}
              className={styles.input}
              required
            />
          </div>

          <button
            type="submit"
            className={styles.button}
            disabled={loading}
          >
            {loading ? 'Calculando...' : 'Calcular Juros'}
          </button>
        </form>

        {erro && <div className={styles.erro}>{erro}</div>}

        {resultado && (
          <div className={styles.resultado}>
            <h2 className={styles.resultadoTitle}>Resultado do Cálculo</h2>
            <div className={styles.resultadoGrid}>
              <div className={styles.resultadoItem}>
                <span className={styles.resultadoLabel}>Valor Original:</span>
                <span className={styles.resultadoValor}>
                  {formatarMoeda(resultado.valor_original)}
                </span>
              </div>
              <div className={styles.resultadoItem}>
                <span className={styles.resultadoLabel}>Data de Vencimento:</span>
                <span className={styles.resultadoValor}>
                  {formatarData(resultado.data_vencimento)}
                </span>
              </div>
              <div className={styles.resultadoItem}>
                <span className={styles.resultadoLabel}>Dias de Atraso:</span>
                <span className={styles.resultadoValor}>
                  {resultado.dias_atraso} {resultado.dias_atraso === 1 ? 'dia' : 'dias'}
                </span>
              </div>
              <div className={styles.resultadoItem}>
                <span className={styles.resultadoLabel}>Multa Diária:</span>
                <span className={styles.resultadoValor}>
                  {(resultado.multa_diaria * 100).toFixed(2)}%
                </span>
              </div>
              <div className={styles.resultadoItem}>
                <span className={styles.resultadoLabel}>Valor dos Juros:</span>
                <span className={styles.resultadoValor}>
                  {formatarMoeda(resultado.valor_juros)}
                </span>
              </div>
              <div className={`${styles.resultadoItem} ${styles.resultadoTotal}`}>
                <span className={styles.resultadoLabel}>Valor Total:</span>
                <span className={styles.resultadoValor}>
                  {formatarMoeda(resultado.valor_total)}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

