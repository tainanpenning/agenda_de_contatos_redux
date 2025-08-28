import { Circulo } from './styles'
import { IoMdPersonAdd } from 'react-icons/io'

const Icon = IoMdPersonAdd as unknown as React.FC<React.SVGProps<SVGSVGElement>>

const BotaoAdicionar = () => (
  <Circulo to="/novo">
    <Icon color="white" />
  </Circulo>
)

export default BotaoAdicionar
