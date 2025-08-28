import Contato from '../../components/Contato'
import { MainContainer, Titulo, Lista } from '../../styles'

import { useSelector } from 'react-redux'
import { RootReducer } from '../../store'

const ListaDeContatos = () => {
  const { items } = useSelector((state: RootReducer) => state.contatos)
  const { termo, criterio, valor } = useSelector(
    (state: RootReducer) => state.filtro
  )

  const filtraTarefas = () => {
    let tarefasFiltradas = items

    if (termo !== undefined) {
      tarefasFiltradas = tarefasFiltradas.filter(
        (item) => item.nome.toLowerCase().search(termo.toLowerCase()) >= 0
      )
      if (criterio === 'status') {
        tarefasFiltradas = tarefasFiltradas.filter(
          (item) => item.status === valor
        )
      }
      return tarefasFiltradas
    } else {
      return items
    }
  }

  const tarefas = filtraTarefas()

  return (
    <MainContainer>
      <Titulo>Contatos</Titulo>
      <Lista>
        {tarefas.map((t) => (
          <li key={t.nome}>
            <Contato
              id={t.id}
              nome={t.nome}
              telefone={t.telefone}
              email={t.email}
              status={t.status}
            />
          </li>
        ))}
      </Lista>
    </MainContainer>
  )
}

export default ListaDeContatos
