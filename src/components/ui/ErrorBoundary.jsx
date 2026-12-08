import { Component } from 'react'
import { AlertTriangle, RotateCcw } from 'lucide-react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-6 bg-coal p-8 text-center">
          <AlertTriangle size={40} className="text-gold" />
          <div>
            <h2 className="font-display text-xl text-ivory">El museo encontró un obstáculo</h2>
            <p className="mt-2 max-w-md font-editorial text-base italic text-beige">
              Ocurrió un error al renderizar la escena tridimensional. Puede deberse a
              limitaciones del dispositivo o del navegador.
            </p>
            {import.meta.env.DEV && (
              <pre className="mt-4 max-w-lg overflow-auto rounded-sm bg-coffee/60 p-3 text-left text-xs text-red-300">
                {String(this.state.error)}
              </pre>
            )}
          </div>
          <button
            onClick={() => {
              this.setState({ error: null })
              window.location.reload()
            }}
            className="flex items-center gap-2 rounded-sm border border-gold/60 bg-coffee/60 px-6 py-3 font-display text-xs uppercase tracking-[0.3em] text-ivory transition hover:bg-coffee"
          >
            <RotateCcw size={14} /> Recargar
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
