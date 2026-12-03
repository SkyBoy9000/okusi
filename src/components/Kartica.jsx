import './Kartica.css'

// Ponovno uporabna komponenta z "children": splošna površina z robom in senco.
function Kartica({ children, naslov, razred = '' }) {
  return (
    <section className={`kartica ${razred}`.trim()}>
      {naslov && <h2 className="kartica__naslov">{naslov}</h2>}
      {children}
    </section>
  )
}

export default Kartica
