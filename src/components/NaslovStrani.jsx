import './NaslovStrani.css'

function NaslovStrani({ naslov, podnaslov }) {
  return (
    <div className="naslov-strani">
      <h1>{naslov}</h1>
      {podnaslov && <p className="naslov-strani__podnaslov">{podnaslov}</p>}
    </div>
  )
}

export default NaslovStrani
