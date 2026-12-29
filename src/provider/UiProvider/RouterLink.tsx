import { useNavigation } from "./NavigationContext"

// Ссылка для routerLink: компоненты пакета передают адрес в href,
// а ссылка роутера ждёт его в to
const RouterLink: React.FC<React.ComponentProps<"a"> & { href: string }> = (
  props,
) => {
  const { href, ...rest } = props

  const { routerLink: Link } = useNavigation()

  if (!Link) return <a href={href} {...rest} />

  return <Link to={href} {...rest} />
}

export default RouterLink
