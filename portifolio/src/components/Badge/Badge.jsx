import {
  SiBootstrap,
  SiCss,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiPython,
  SiReact,
} from 'react-icons/si'

const iconesTecnologia = {
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  React: SiReact,
  Bootstrap: SiBootstrap,
  Python: SiPython,
  Git: SiGit,
}

function Badge({ texto, cor = 'neutra' }) {
  const IconeTecnologia = iconesTecnologia[texto]

  return (
    <span className={`etiqueta etiqueta--${cor}`}>
      {IconeTecnologia && (
        <IconeTecnologia
          className="etiqueta__icone"
          size={14}
          aria-hidden="true"
          focusable="false"
        />
      )}
      {texto}
    </span>
  )
}

export default Badge