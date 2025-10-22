
type Entry = { ts: string; actor: string; action: string; details?: any }
const _log: Entry[] = []

export const Audit = {
  add(actor: string, action: string, details?: any) {
    _log.unshift({ ts: new Date().toISOString(), actor, action, details })
    if (_log.length > 500) _log.pop()
  },
  list(limit = 50) {
    return _log.slice(0, limit)
  }
}
