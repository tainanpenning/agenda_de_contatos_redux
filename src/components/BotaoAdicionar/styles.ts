import { Link } from 'react-router-dom'
import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const Circulo = styled(Link)`
  height: 64px;
  width: 64px;
  background-color: ${variaveis.verde};
  color: #fff;
  position: fixed;
  border-radius: 20%;
  bottom: 24px;
  left: 130px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 40px;

  @media screen and (max-width: 768px) {
    left: 28px;
  }
`
