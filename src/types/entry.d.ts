declare global {
  interface Sound {
    id: string
  }

  var Entry: {
    initSound(sound: Sound | null): void
    generateHash(): string

    ContextMenu: {
      show(this: typeof Entry.ContextMenu, options: { text: string, callback(): void }[], className: string, coordinate: { x: number, y: number }): void
      onContextmenu(this: typeof Entry.ContextMenu, target: HTMLElement, callback: (coordinate: { x: number, y: number }) => void): void
    }

    playground: {
      object: {
        getSound(id: string): Sound | null
      }
    }
  }

  var Lang: {
    Workspace: Record<string, string>
  }

  var _: typeof import('lodash')
}

export {}
