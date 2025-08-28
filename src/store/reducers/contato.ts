import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import Contato from '../../models/Contato'
import * as enums from '../../utils/enums/Contato'

type ContatosState = {
  items: Contato[]
}

const initialState: ContatosState = {
  items: [
    {
      id: 1,
      nome: 'João',
      telefone: '(99) 99999-9999',
      email: 'xxxx@xxxx.com',
      status: enums.Status.NAOFAVORITO
    },
    {
      id: 2,
      nome: 'Cláudio',
      telefone: '(99) 99999-9999',
      email: 'xxxx@xxxx.com',
      status: enums.Status.NAOFAVORITO
    },
    {
      id: 3,
      nome: 'Amanda',
      telefone: '(99) 99999-9999',
      email: 'xxxx@xxxx.com',
      status: enums.Status.FAVORITO
    }
  ]
}

const contatosSlice = createSlice({
  name: 'tarefas',
  initialState,
  reducers: {
    remover: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        (contato) => contato.id !== action.payload
      )
    },
    editar: (state, action: PayloadAction<Contato>) => {
      const indexContato = state.items.findIndex(
        (c) => c.id === action.payload.id
      )

      if (indexContato >= 0) {
        state.items[indexContato] = action.payload
      }
    },
    cadastrar: (state, action: PayloadAction<Omit<Contato, 'id'>>) => {
      const contatoJaExiste = state.items.find(
        (contato) =>
          contato.nome.toLowerCase() === action.payload.nome.toLowerCase()
      )

      if (contatoJaExiste) {
        alert('Já existe um contato com esse nome!')
      } else {
        const ultimoContato = state.items[state.items.length - 1]

        const novoContato = {
          ...action.payload,
          id: ultimoContato ? ultimoContato.id + 1 : 1
        }
        state.items.push(novoContato)
      }
    },
    alteraStatus: (
      state,
      action: PayloadAction<{ id: number; favoritado: boolean }>
    ) => {
      const indexContato = state.items.findIndex(
        (c) => c.id === action.payload.id
      )

      if (indexContato >= 0) {
        state.items[indexContato].status = action.payload.favoritado
          ? enums.Status.FAVORITO
          : enums.Status.NAOFAVORITO
      }
    }
  }
})

export const { remover, editar, cadastrar, alteraStatus } =
  contatosSlice.actions

export default contatosSlice.reducer
