
import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

function edge(probability, odds) {
  if (!probability || !odds) return 0;
  return (probability / 100 * odds - 1) * 100;
}

function profit(odds, stake, result) {
  if (result === 'win') return (odds - 1) * stake;
  if (result === 'loss') return -stake;
  return 0;
}

export default function Home() {

  const [bets, setBets] = useState([])
  const [tab, setTab] = useState('value')

  const addBet = () => {
    setBets([...bets, {
      id: uuidv4(),
      date: new Date().toLocaleDateString(),
      match: 'Team A vs Team B',
      market: 'Over 2.5',
      odds: 2.0,
      probability: 50,
      stake: 1,
      result: 'pending'
    }])
  }

  const updateBet = (id, field, value) => {
    setBets(bets.map(b => b.id === id ? { ...b, [field]: value } : b))
  }

  const valueBets = bets.filter(b => b.result === 'pending')
  const historyBets = bets.filter(b => b.result !== 'pending')

  return (
    <div style={{padding:20, background:'#0f172a', minHeight:'100vh', color:'white'}}>
      <h1>Value Bet Tracker</h1>

      <div style={{marginBottom:20}}>
        <button onClick={() => setTab('value')} style={{background: tab==='value'?'green':'gray', marginRight:10}}>Value Bets</button>
        <button onClick={() => setTab('history')} style={{background: tab==='history'?'green':'gray'}}>History</button>
      </div>

      {tab === 'value' && (
        <>
          <button onClick={addBet} style={{background:'green', marginBottom:20}}>Add Bet</button>
          {valueBets.map(bet => (
            <div key={bet.id} style={{background:'#1e293b', padding:16, borderRadius:16, marginBottom:16}}>
              <h3>{bet.match}</h3>
              <p>{bet.date}</p>
              <input value={bet.market} onChange={(e)=>updateBet(bet.id,'market',e.target.value)} placeholder="Market" />
              <input type="number" value={bet.odds} onChange={(e)=>updateBet(bet.id,'odds',parseFloat(e.target.value))} placeholder="Odds" />
              <input type="number" value={bet.probability} onChange={(e)=>updateBet(bet.id,'probability',parseFloat(e.target.value))} placeholder="Probability %" />
              <input type="number" value={bet.stake} onChange={(e)=>updateBet(bet.id,'stake',parseFloat(e.target.value))} placeholder="Stake" />
              <p>Edge: {edge(bet.probability, bet.odds).toFixed(2)}%</p>
              <select value={bet.result} onChange={(e)=>updateBet(bet.id,'result',e.target.value)}>
                <option value="pending">Pending</option>
                <option value="win">Win</option>
                <option value="loss">Loss</option>
              </select>
              {bet.result !== 'pending' && (
                <p style={{color: profit(bet.odds, bet.stake, bet.result)>=0?'lime':'red'}}>
                  Profit: {profit(bet.odds, bet.stake, bet.result).toFixed(2)} units
                </p>
              )}
            </div>
          ))}
        </>
      )}

      {tab === 'history' && (
        <>
          {historyBets.map(bet => (
            <div key={bet.id} style={{background:'#1e293b', padding:16, borderRadius:16, marginBottom:16}}>
              <h3>{bet.match}</h3>
              <p>Result: {bet.result}</p>
              <p>Profit: {profit(bet.odds, bet.stake, bet.result).toFixed(2)} units</p>
            </div>
          ))}
        </>
      )}
    </div>
  )
}
