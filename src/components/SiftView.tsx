import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Card, DeckId } from '../lib/types'
import type { Store } from '../lib/store'
import { siftQueue } from '../lib/session'
import { DECKS } from '../data'
import { ipaOf } from '../lib/ipa'
import { speakable } from '../lib/phrase'
import { speak, stopSpeaking } from '../lib/speech'
import { Speaker } from './Speaker'

interface Props {
  store: Store
  onDone: () => void
}

/**
 * Sifting: deciding which words you already know, so the study queue only
 * ever holds the gaps. One tap a word, most frequent first.
 *
 * This is deliberately not studying. It never schedules anything and never
 * touches the daily new-card allowance; marking a word known removes it from
 * the queue, marking it unknown leaves it to be introduced normally.
 */
export function SiftView({ store, onDone }: Props) {
  const { state, setSifted, markKnownUpTo } = store
  // NGSL and BSL are the lists sifting is for — single words you either know
  // or do not. Offer them first, and fall back to whatever has a backlog.
  const [deck, setDeck] = useState<DeckId>(() => {
    const order: DeckId[] = ['NGSL', 'BSL', 'ACL', 'AFL']
    const first = order.find((d) => state.settings.decks[d] && siftQueue(state, d).length)
    return first ?? 'NGSL'
  })
  // The queue is taken once per deck so answers do not reshuffle what is left.
  const queue = useMemo(() => siftQueue(state, deck), [deck])
  const [index, setIndex] = useState(0)
  const [marked, setMarked] = useState<{ known: number; unknown: number }>({ known: 0, unknown: 0 })
  const [history, setHistory] = useState<string[]>([])

  const card: Card | undefined = queue[index]
  const settings = state.settings

  useEffect(() => {
    setIndex(0)
    setMarked({ known: 0, unknown: 0 })
    setHistory([])
  }, [deck])

  useEffect(() => {
    if (card && settings.autoPlay) {
      speak(speakable(card.term), { voiceUri: settings.voiceUri, rate: settings.rate })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [card?.id])

  useEffect(() => () => stopSpeaking(), [])

  const answer = useCallback(
    (known: boolean) => {
      if (!card) return
      // Both verdicts are recorded. "Learn it" has to be too, or the card
      // comes back for sifting every time until it happens to be studied.
      setSifted(card.id, known ? 'known' : 'learn')
      setMarked((m) => ({
        known: m.known + (known ? 1 : 0),
        unknown: m.unknown + (known ? 0 : 1),
      }))
      setHistory((h) => [...h, card.id])
      setIndex((i) => i + 1)
    },
    [card, setSifted],
  )

  const undo = useCallback(() => {
    if (!history.length) return
    const last = history[history.length - 1]
    const wasKnown = state.sifted[last] === 'known'
    setSifted(last, null)
    setHistory((h) => h.slice(0, -1))
    setMarked((m) => ({
      known: m.known - (wasKnown ? 1 : 0),
      unknown: m.unknown - (wasKnown ? 0 : 1),
    }))
    setIndex((i) => Math.max(0, i - 1))
  }, [history, setSifted, state.sifted])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === '2') answer(false)
      else if (e.key === 'ArrowLeft' || e.key === '1') answer(true)
      else if (e.key === 'Backspace') {
        e.preventDefault()
        undo()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [answer, undo])

  const available = DECKS.filter((d) => state.settings.decks[d.id])
  const ipa = card ? ipaOf(card.term) : null
  const done = marked.known + marked.unknown

  return (
    <div className="study">
      <div className="study-head">
        <button className="icon-btn" onClick={onDone} aria-label="Leave sifting">
          ✕
        </button>
        <div className="study-bar">
          <i style={{ width: `${queue.length ? (index / queue.length) * 100 : 100}%` }} />
        </div>
        <span className="faint tnum" style={{ minWidth: 62, textAlign: 'right' }}>
          {Math.max(0, queue.length - index)} left
        </span>
      </div>

      <div className="filters">
        {available.map((d) => (
          <button
            key={d.id}
            className="chip"
            aria-pressed={deck === d.id}
            onClick={() => setDeck(d.id)}
          >
            {d.name} <span className="tnum">{siftQueue(state, d.id).length}</span>
          </button>
        ))}
      </div>

      {card ? (
        <>
          <div className="flashcard" key={card.id}>
            <div className="row" style={{ justifyContent: 'center', gap: 8 }}>
              <span className={`pill ${card.deck.toLowerCase()}`}>{card.deck}</span>
              {card.rank ? <span className="pill tnum">#{card.rank}</span> : null}
            </div>
            <div className={`term${card.term.length > 22 ? ' small' : ''}`}>{card.term}</div>
            {ipa ? <div className="ipa">{ipa}</div> : null}
            <Speaker
              text={speakable(card.term)}
              settings={settings}
              variant="big"
              label="Play the word"
            />
            <div className="faint">Do you already know this word?</div>
          </div>

          <div className="sift-actions">
            <button className="btn sift-known" onClick={() => answer(true)}>
              I know it
              <small>skip for good</small>
            </button>
            <button className="btn sift-unknown" onClick={() => answer(false)}>
              Learn it
              <small>into the queue</small>
            </button>
          </div>

          <div className="row" style={{ marginTop: 4 }}>
            <button className="btn btn-ghost" onClick={undo} disabled={!history.length}>
              ↩ Undo
            </button>
            {card.rank ? (
              <button
                className="btn btn-ghost"
                onClick={() => {
                  markKnownUpTo(card.deck, card.rank!)
                  setIndex(queue.findIndex((c) => (c.rank ?? 0) > card.rank!))
                }}
                title="Everything more frequent than this word counts as known"
              >
                Know all above #{card.rank}
              </button>
            ) : null}
          </div>

          <p className="faint" style={{ textAlign: 'center', margin: '6px 2px 0' }}>
            {done} sifted this session · {marked.known} known · {marked.unknown} to learn
          </p>
        </>
      ) : (
        <div className="empty">
          <div className="big">✅</div>
          <h2 style={{ margin: '0 0 6px' }}>Nothing left to sift</h2>
          <p className="muted" style={{ marginTop: 0 }}>
            {done > 0
              ? `${marked.known} marked known, ${marked.unknown} sent to the study queue.`
              : 'Every word in this list has been judged or started.'}
          </p>
          <button className="btn btn-primary" onClick={onDone} style={{ marginTop: 10 }}>
            Back to home
          </button>
        </div>
      )}
    </div>
  )
}
