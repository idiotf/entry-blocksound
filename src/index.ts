function setSoundId(id: string) {
  const magnetingSound = Entry.playground.object.getSound(id)
  if (magnetingSound) magnetingSound.id = Entry.generateHash()

  const sound = Entry.playground.object.getSound(soundView.id)
  if (sound) sound.id = id

  Entry.initSound(sound)
}

let soundView: HTMLElement

const getInjectOptions = () => [
  {
    text: '블록 끼우기 소리로 설정',
    callback: () => setSoundId('entryMagneting'),
  }, {
    text: '블록 삭제 소리로 설정',
    callback: () => setSoundId('entryDelete'),
  },
]

function initPatch() {
  const detectOptions = [
    Lang.Workspace.context_rename,
    Lang.Workspace.context_duplicate,
    Lang.Workspace.context_remove,
    Lang.Workspace.context_download_sound,
  ]

  const ctxMenu = Entry.ContextMenu

  ctxMenu.onContextmenu = (func => function(view, callback) {
    return func.call(this, view, coordinate => (soundView = view, callback(coordinate)))
  })(ctxMenu.onContextmenu)

  ctxMenu.show = (show => function(options, className, coordinate) {
    if (_.isEqual(detectOptions, options.map(v => v.text))) options.push(...getInjectOptions())
    return show.call(this, options, className, coordinate)
  })(ctxMenu.show)
}

if ('Entry' in self) initPatch()
else new MutationObserver((_, observer) => {
  if ('Entry' in self) {
    initPatch()
    observer.disconnect()
  }
}).observe(document, { subtree: true, childList: true })
