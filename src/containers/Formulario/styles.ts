import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const Form = styled.form`
  max-width: 547px;
  width: 100%;
  font-weight: bold;
  font-size: 14px;
  color: ${variaveis.cinza};
`

export const Opcoes = styled.div`
  padding: 8px 0;
  text-transform: capitalize;

  h2 {
    margin-bottom: 4px;
  }
`

export const Opcao = styled.div`
  display: inline-flex;
  align-items: center;
  margin-right: 8px;
  margin-bottom: 8px;

  input {
    margin-right: 2px;
  }
`
