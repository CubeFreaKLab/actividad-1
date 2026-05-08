import { useState, type PointerEvent } from 'react'
import './App.css'

type Point = {
  x: number
  y: number
}

const desktopIcons = [
  { icon: '/icons/computer-face.png', label: 'Inicio' },
  { icon: '/icons/folder.png', label: 'Proyectos' },
  { icon: '/icons/terminal.png', label: 'Terminal' },
  { icon: '/icons/notes-pencil.png', label: 'Notas' },
  { icon: '/icons/heart.png', label: 'Sobre mí' },
]

const actionButtons = [
  { icon: '/icons/user.png', label: 'Sobre mí' },
  { icon: '/icons/folder.png', label: 'Proyectos' },
  {
    icon: '/icons/github.png',
    label: 'GitHub',
    href: 'https://github.com/CubeFreaKLab',
  },
]

const statusIcons = [
  { icon: '/icons/wifi.png', label: 'WiFi' },
  { icon: '/icons/volume.png', label: 'Volumen' },
  { icon: '/icons/battery.png', label: 'Batería' },
]

function App() {
  const [windowPosition, setWindowPosition] = useState<Point>({ x: 0, y: 0 })
  const [iconPositions, setIconPositions] = useState<Record<string, Point>>({})

  const startDrag = (
    event: PointerEvent<HTMLElement>,
    currentPosition: Point,
    setPosition: (position: Point) => void,
  ) => {
    if (event.button !== 0) {
      return
    }

    event.preventDefault()

    const startX = event.clientX
    const startY = event.clientY

    document.body.classList.add('is-dragging')

    const handlePointerMove = (moveEvent: globalThis.PointerEvent) => {
      setPosition({
        x: currentPosition.x + moveEvent.clientX - startX,
        y: currentPosition.y + moveEvent.clientY - startY,
      })
    }

    const stopDrag = () => {
      document.body.classList.remove('is-dragging')
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', stopDrag)
      window.removeEventListener('pointercancel', stopDrag)
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', stopDrag)
    window.addEventListener('pointercancel', stopDrag)
  }

  const startWindowDrag = (event: PointerEvent<HTMLElement>) => {
    startDrag(event, windowPosition, setWindowPosition)
  }

  const startIconDrag = (
    label: string,
    event: PointerEvent<HTMLButtonElement>,
  ) => {
    startDrag(event, iconPositions[label] ?? { x: 0, y: 0 }, (position) => {
      setIconPositions((currentPositions) => ({
        ...currentPositions,
        [label]: position,
      }))
    })
  }

  return (
    <div className="desktop-shell">
      <header className="system-bar" aria-label="Barra del sistema">
        <div className="system-brand">
          <img src="/icons/monitor.png" alt="" className="system-icon" />
          <span>CubeOS</span>
        </div>

        <nav className="system-menu" aria-label="Menú principal">
          <a href="#file">File</a>
          <a href="#edit">Edit</a>
          <a href="#view">View</a>
          <a href="#help">Help</a>
        </nav>

        <div className="system-status" aria-label="Estado del sistema">
          {statusIcons.map((item) => (
            <button
              key={item.label}
              type="button"
              className="status-icon"
              aria-label={item.label}
            >
              <img src={item.icon} alt="" />
            </button>
          ))}
          <span>10:24 PM</span>
        </div>
      </header>

      <main className="desktop-area">
        <aside className="desktop-icons" aria-label="Accesos de escritorio">
          {desktopIcons.map((item) => (
            <button
              key={item.label}
              className="desktop-icon"
              type="button"
              onPointerDown={(event) => startIconDrag(item.label, event)}
              style={{
                transform: `translate3d(${iconPositions[item.label]?.x ?? 0}px, ${
                  iconPositions[item.label]?.y ?? 0
                }px, 0)`,
              }}
            >
              <img src={item.icon} alt="" />
              <span>{item.label}</span>
            </button>
          ))}
        </aside>

        <section
          className="notepad-window"
          aria-labelledby="about-title"
          style={{
            transform: `translate3d(${windowPosition.x}px, ${windowPosition.y}px, 0)`,
          }}
        >
          <div className="window-titlebar" onPointerDown={startWindowDrag}>
            <div className="window-title">
              <img src="/icons/notepad.png" alt="" />
              <span>about_me.txt</span>
            </div>

            <div
              className="window-controls"
              aria-label="Controles de ventana"
              onPointerDown={(event) => event.stopPropagation()}
            >
              <button type="button" aria-label="Minimizar">
                −
              </button>
              <button type="button" aria-label="Maximizar">
                □
              </button>
              <button type="button" className="close" aria-label="Cerrar">
                ×
              </button>
            </div>
          </div>

          <div className="paper">
            <div className="paper-content">
              <h1 id="about-title">
                CubeFreaK!
                <span className="title-cursor" aria-hidden="true" />
              </h1>

              <p className="name">Jorge Daniel Choque Ferrufino</p>

              <p className="student-line">
                <img src="/icons/graduation-cap.png" alt="" />
                <span>Systems Student</span>
              </p>

              <hr />

              <p className="bio">
                Hola, soy Jorge Daniel Choque Ferrufino, estudiante de
                Sistemas. Me apasionan los videojuegos, el desarrollo web, el
                diseño de interfaces, la creación de experiencias digitales, la
                inteligencia artificial y la evolución de las nuevas
                tecnologías.
              </p>

              <hr />

              <div className="action-row" aria-label="Enlaces principales">
                {actionButtons.map((item) =>
                  'href' in item ? (
                    <a
                      key={item.label}
                      className="action-btn"
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src={item.icon} alt="" />
                      <span>{item.label}</span>
                    </a>
                  ) : (
                    <button
                      key={item.label}
                      type="button"
                      className="action-btn"
                    >
                      <img src={item.icon} alt="" />
                      <span>{item.label}</span>
                    </button>
                  ),
                )}
              </div>
            </div>
          </div>
        </section>

        <div className="focus-widget" aria-hidden="true">
          <div className="focus-clock">10:24</div>
          <div className="focus-mode">FOCUS MODE</div>
        </div>
      </main>

      <footer className="bottom-bar">
        <p>
          <span aria-hidden="true">★</span>
          Desarrollando ideas, creando soluciones.
        </p>
        <p>
          <span aria-hidden="true">&lt;/&gt;</span>
          Hecho con ❤️ y mucho café
        </p>
      </footer>
    </div>
  )
}

export default App
