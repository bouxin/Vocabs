import type { Card } from '../lib/types'

/** The facts the published lists give us about a phrase. */
export function CardMeta({ card }: { card: Card }) {
  // NGSL and BSL are ranked single words: position in the list and how often
  // the word occurs are the facts worth showing.
  if (card.isWord) {
    return (
      <>
        {card.rank ? (
          <div className="meta-row">
            <span className="faint">Frequency rank</span>
            <span className="tnum">
              #{card.rank.toLocaleString()}
              {card.band ? ` · band ${card.band}` : ''}
            </span>
          </div>
        ) : null}
        {card.freqPerMillion !== undefined ? (
          <div className="meta-row">
            <span className="faint">Per million words</span>
            <span className="tnum">{card.freqPerMillion.toLocaleString()}</span>
          </div>
        ) : null}
      </>
    )
  }

  if (card.deck === 'ACL') {
    if (!card.headwords?.length) return null
    return (
      <div className="meta-row">
        <span className="faint">Listed under</span>
        <span>{card.headwords.join(', ')}</span>
      </div>
    )
  }
  return (
    <>
      {card.sub ? (
        <div className="meta-row">
          <span className="faint">Sublist</span>
          <span>
            {card.sub === 'core' ? 'Core' : card.sub === 'written' ? 'Written' : 'Spoken'}
            {card.rank ? ` · rank ${card.rank}` : ''}
          </span>
        </div>
      ) : null}
      {card.freqWriting !== undefined ? (
        <div className="meta-row">
          <span className="faint">Per million words</span>
          <span className="tnum">
            {card.freqWriting} writing · {card.freqSpeech} speech
          </span>
        </div>
      ) : null}
    </>
  )
}
