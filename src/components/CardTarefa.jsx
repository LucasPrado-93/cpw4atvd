import { useState } from "react"

function CardTarefa({ texto, onRemover }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const maxChars = 45

  function abrirModal() {
    setIsModalOpen(true)
  }

  function fecharModal() {
    setIsModalOpen(false)
  }

  const textoTruncado = texto.length > maxChars 
    ? texto.substring(0, maxChars) + "..."
    : texto

  const mostrarBotaoVisualizar = texto.length > maxChars

  return (
    <>
      <div className="card">
        <div className="card-left">
          <p className="card-texto">{textoTruncado}</p>
        </div>

        <div className="card-right">
          {mostrarBotaoVisualizar && (
            <button className="botao-visualizar" onClick={abrirModal}>
              Visualizar Texto
            </button>
          )}
          <button
            className="botao-remover"
            onClick={onRemover}
          >
            Remover
          </button>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={fecharModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Visualizar Texto Completo</h2>
              <button className="modal-close" onClick={fecharModal}>×</button>
            </div>
            <div className="modal-body">
              <p>{texto}</p>
            </div>
            <div className="modal-footer">
              <button className="botao-fechar-modal" onClick={fecharModal}>
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default CardTarefa
