import { useEffect, useState } from 'react'
import { loadStationContent, hasStationContent } from '../data/content/loader.js'

// Loads one station's content chunk on demand. The home page never downloads question banks.
export function useStationContent(stationId) {
  const available = hasStationContent(stationId)
  const [state, setState] = useState({ loading: available, data: null, error: false })

  useEffect(() => {
    let alive = true
    if (!hasStationContent(stationId)) {
      setState({ loading: false, data: null, error: false })
      return undefined
    }
    setState({ loading: true, data: null, error: false })
    loadStationContent(stationId)
      .then(data => { if (alive) setState({ loading: false, data, error: false }) })
      .catch(() => { if (alive) setState({ loading: false, data: null, error: true }) })
    return () => { alive = false }
  }, [stationId])

  return { ...state, available }
}
