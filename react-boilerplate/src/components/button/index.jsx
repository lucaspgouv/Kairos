import { MyButton } from './styles.js'

function Button({ children }) {
  return <MyButton type="button">{children}</MyButton>
}

export default Button