import { useDispatch, useSelector } from 'react-redux'
import FiltroCard from '../../components/FiltroCard'

import * as S from './styles'
import { RootReducer } from '../../store'
import { alteraTermo } from '../../store/reducers/filtro'
import * as enums from '../../utils/enums/Contato'
import { Campo } from '../../styles'
import { useNavigate } from 'react-router-dom'

type Props = {
  mostrarFiltros: boolean
}

const BarraLateral = ({ mostrarFiltros }: Props) => {
  const navigate = useNavigate()
  const dispacth = useDispatch()
  const { termo } = useSelector((state: RootReducer) => state.filtro)

  return (
    <S.Aside>
      <div>
        {mostrarFiltros ? (
          <>
            <Campo
              type="text"
              placeholder="Buscar"
              value={termo}
              onChange={(evento) => dispacth(alteraTermo(evento.target.value))}
            />
            <S.Filtros>
              <FiltroCard criterio="todos" legenda="Todos" />
              <FiltroCard
                valor={enums.Status.FAVORITO}
                criterio="status"
                legenda="Favoritos"
              />
              <FiltroCard
                valor={enums.Status.NAOFAVORITO}
                criterio="status"
                legenda="Não-Favoritos"
              />
            </S.Filtros>
          </>
        ) : (
          <S.BotaoVoltar onClick={() => navigate('/')} type="submit">
            Voltar a lista de contatos
          </S.BotaoVoltar>
        )}
      </div>
    </S.Aside>
  )
}

export default BarraLateral
