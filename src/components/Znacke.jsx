import Znacka from './Znacka'

// Seznam značk. Z "najvec" jih prikaže le nekaj, ostale pa sešteje (npr. +2).
function Znacke({ kategorije, najvec = Infinity }) {
  const skrite = kategorije.slice(najvec)
  return (
    <div className="znacke">
      {kategorije.slice(0, najvec).map((k) => (
        <Znacka key={k} besedilo={k} />
      ))}
      {skrite.length > 0 && <Znacka besedilo={`+${skrite.length}`} />}
    </div>
  )
}

export default Znacke
