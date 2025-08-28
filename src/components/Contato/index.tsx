import { ChangeEvent, useState } from 'react'
import { useDispatch } from 'react-redux'

import * as S from './styles'
import * as enums from '../../utils/enums/Contato'

import { remover, editar, alteraStatus } from '../../store/reducers/contato'
import TarefaClass from '../../models/Contato'
import { Botao, BotaoSalvar } from '../../styles'

type Props = TarefaClass

const Tarefa = ({
  nome: nomeOriginal,
  telefone: telefoneOriginal,
  email: emailOriginal,
  status,
  id
}: Props) => {
  const dispatch = useDispatch()
  const [editando, setEditando] = useState(false)

  const [nome, setNome] = useState(nomeOriginal)
  const [telefone, setTelefone] = useState(telefoneOriginal)
  const [email, setEmail] = useState(emailOriginal)

  function validaEdicao() {
    if (!nome.trim() || !telefone.trim() || !email.trim()) {
      alert('Por favor, preencha todos os campos antes de salvar.')
      return cancelarEdicao()
    } else {
      dispatch(
        editar({
          nome,
          telefone,
          email,
          status: enums.Status.NAOFAVORITO,
          id
        }),
        setEditando(false)
      )
    }
  }
  function cancelarEdicao() {
    setEditando(false)
    setNome(nomeOriginal)
    setTelefone(telefoneOriginal)
    setEmail(emailOriginal)
  }

  function alteraStatusTarefa(evento: ChangeEvent<HTMLInputElement>) {
    dispatch(alteraStatus({ id, favoritado: evento.target.checked }))
  }

  return (
    <S.Card>
      <label htmlFor={nome}>
        <div>
          <input
            type="checkbox"
            id={nome}
            checked={status === enums.Status.FAVORITO}
            onChange={alteraStatusTarefa}
          />
          <S.Titulo>
            {editando && <em>Editando: </em>}
            {nome}
          </S.Titulo>
        </div>
        <S.Tag $parametro="status" $status={status}>
          {status}
        </S.Tag>
      </label>
      <S.CampoCard
        disabled={!editando}
        value={nome}
        onChange={(evento) => setNome(evento.target.value)}
      />
      <S.CampoCard
        disabled={!editando}
        value={telefone}
        onChange={(evento) => setTelefone(evento.target.value)}
      />
      <S.CampoCard
        disabled={!editando}
        value={email}
        onChange={(evento) => setEmail(evento.target.value)}
      />
      <S.BarraAcoes>
        {editando ? (
          <>
            <BotaoSalvar onClick={() => validaEdicao()}>Salvar</BotaoSalvar>
            <S.BotaoCancelarRemover onClick={cancelarEdicao}>
              Cancelar
            </S.BotaoCancelarRemover>
          </>
        ) : (
          <>
            <Botao onClick={() => setEditando(true)}>Editar</Botao>
            <S.BotaoCancelarRemover onClick={() => dispatch(remover(id))}>
              Remover
            </S.BotaoCancelarRemover>
          </>
        )}
      </S.BarraAcoes>
    </S.Card>
  )
}

export default Tarefa
