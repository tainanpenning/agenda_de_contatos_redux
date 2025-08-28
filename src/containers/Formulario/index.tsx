import { FormEvent, useState } from 'react'
import { useDispatch } from 'react-redux'
import InputMask from 'react-input-mask'

import { BotaoSalvar, Campo, MainContainer, Titulo } from '../../styles'
import { Form, Opcao, Opcoes } from './styles'
import * as enums from '../../utils/enums/Contato'
import { cadastrar } from '../../store/reducers/contato'
import { useNavigate } from 'react-router-dom'

const Formulario = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState(enums.Status.NAOFAVORITO)

  const cadastrarTarefa = (evento: FormEvent) => {
    evento.preventDefault()

    dispatch(
      cadastrar({
        nome,
        telefone,
        email,
        status
      })
    )
    navigate('/')
  }

  return (
    <MainContainer>
      <Titulo>Novo Contato</Titulo>
      <Form onSubmit={cadastrarTarefa}>
        <Campo
          value={nome}
          onChange={({ target }) => setNome(target.value)}
          type="text"
          placeholder="Nome"
          required
        />
        <Campo
          as={InputMask}
          mask="(99) 99999-9999"
          value={telefone}
          onChange={({ target }) => setTelefone(target.value)}
          type="tel"
          placeholder="(00) 00000-0000"
          required
        />
        <Campo
          value={email}
          onChange={({ target }) => setEmail(target.value)}
          type="email"
          placeholder="E-mail"
          required
        />
        <Opcoes>
          <h2>Marcar como:</h2>
          {Object.values(enums.Status).map((status) => (
            <Opcao key={status}>
              <input
                value={status}
                name="prioridade"
                type="radio"
                onChange={({ target }) =>
                  setStatus(target.value as enums.Status)
                }
                id={status}
                defaultChecked={status === enums.Status.NAOFAVORITO}
              />{' '}
              <label htmlFor={status}>{status}</label>
            </Opcao>
          ))}
        </Opcoes>
        <BotaoSalvar type="submit">Salvar</BotaoSalvar>
      </Form>
    </MainContainer>
  )
}

export default Formulario
