import { useId } from 'react'
import './VnosnoPolje.css'

// Ponovno uporabna komponenta: oznaka + polje + prostor za sporočilo o napaki.
function VnosnoPolje({ oznaka, tip = 'text', napaka, vrstice, children, ...ostalo }) {
  const id = useId()
  const idNapake = `${id}-napaka`
  const skupno = {
    id,
    'aria-invalid': napaka ? 'true' : undefined,
    'aria-describedby': idNapake,
    ...ostalo,
  }

  let polje
  if (tip === 'select') {
    polje = <select {...skupno}>{children}</select>
  } else if (tip === 'textarea') {
    polje = <textarea rows={vrstice ?? 4} {...skupno} />
  } else {
    polje = <input type={tip} {...skupno} />
  }

  return (
    <div className="polje">
      <label htmlFor={id} className="polje__oznaka">
        {oznaka}
      </label>
      {polje}
      <p id={idNapake} className="polje__napaka" role="alert">
        {napaka}
      </p>
    </div>
  )
}

export default VnosnoPolje
