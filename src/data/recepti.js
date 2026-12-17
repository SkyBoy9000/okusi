import palacinke from '../assets/slike/palacinke.svg'
import bolonjez from '../assets/slike/testenine-bolonjez.svg'
import juha from '../assets/slike/zelenjavna-juha.svg'
import pizza from '../assets/slike/pizza-margherita.svg'
import torta from '../assets/slike/sadna-torta.svg'
import losos from '../assets/slike/losos-z-limono.svg'
import solata from '../assets/slike/solata-s-kozjim-sirom.svg'
import brownie from '../assets/slike/cokoladni-brownie.svg'
import curry from '../assets/slike/piscancji-curry.svg'
import zavitek from '../assets/slike/jabolcni-zavitek.svg'

// Testni podatki: oblikovani tako, kot bodo kasneje shranjeni v bazi.
export const recepti = [
  {
    id: 1,
    naziv: 'Domače palačinke',
    opis: 'Tanke, mehke palačinke za nedeljski zajtrk. Odlične z marmelado, orehi ali Nutello.',
    kategorije: ['Zajtrk', 'Sladica', 'Jajca', 'Vegetarijansko'],
    slika: palacinke,
    alt: 'Krožnik palačink',
    cas: 25,
    tezavnost: 'Lahko',
    sestavine: ['250 g moke', '3 jajca', '5 dl mleka', 'ščepec soli', '2 žlici olja'],
    koraki: [
      'Vse sestavine zmešaj v gladko testo brez grudic.',
      'Testo pusti počivati 15 minut.',
      'Na segreti ponvi speci tanke palačinke z obeh strani.',
    ],
  },
  {
    id: 2,
    naziv: 'Špageti bolonjez',
    opis: 'Klasična omaka z mletim mesom, ki se počasi duši, da postane bogata in sočna.',
    kategorije: ['Glavna jed', 'Italijanska', 'Mesna jed', 'Testenine'],
    slika: bolonjez,
    alt: 'Špageti z mesno omako',
    cas: 90,
    tezavnost: 'Srednje',
    sestavine: ['400 g špagetov', '500 g mletega mesa', '1 čebula', '2 stroka česna', '700 g paradižnikove mezge'],
    koraki: [
      'Na olju prepraži čebulo in česen, nato dodaj meso.',
      'Zalij s paradižnikovo mezgo in duši vsaj 1 uro.',
      'Špagete skuhaj al dente in jih zmešaj z omako.',
    ],
  },
  {
    id: 3,
    naziv: 'Zelenjavna juha',
    opis: 'Lahka in hranljiva juha iz sezonske zelenjave, primerna za vsak dan.',
    kategorije: ['Juha', 'Zelenjava', 'Vegetarijansko', 'Vegansko', 'Lahka jed'],
    slika: juha,
    alt: 'Skleda zelenjavne juhe',
    cas: 40,
    tezavnost: 'Lahko',
    sestavine: ['2 korenčka', '1 por', '2 krompirja', '1 l vode', 'peteršilj'],
    koraki: [
      'Zelenjavo olupi in nareži na kocke.',
      'Kuhaj v osoljeni vodi 25 minut.',
      'Potresi s sesekljanim peteršiljem.',
    ],
  },
  {
    id: 4,
    naziv: 'Pizza margherita',
    opis: 'Hrustljavo testo, paradižnikova omaka, mocarela in sveža bazilika.',
    kategorije: ['Glavna jed', 'Italijanska', 'Sir', 'Vegetarijansko', 'Iz pečice'],
    slika: pizza,
    alt: 'Pizza margherita',
    cas: 60,
    tezavnost: 'Srednje',
    sestavine: ['500 g moke', '300 ml tople vode', '7 g kvasa', '200 g mocarele', 'bazilika'],
    koraki: [
      'Zamesi testo in ga pusti vzhajati 40 minut.',
      'Razvleci ga, premaži z omako in obloži z mocarelo.',
      'Peci 10 minut pri 250 °C, na koncu dodaj baziliko.',
    ],
  },
  {
    id: 5,
    naziv: 'Sadna torta',
    opis: 'Lahka biskvitna torta s smetanovim kremom in sezonskim sadjem.',
    kategorije: ['Sladica', 'Sadje', 'Vegetarijansko', 'Praznično'],
    slika: torta,
    alt: 'Torta s sadjem',
    cas: 120,
    tezavnost: 'Zahtevno',
    sestavine: ['4 jajca', '120 g sladkorja', '120 g moke', '4 dl sladke smetane', '300 g sadja'],
    koraki: [
      'Speci biskvit in ga ohladi.',
      'Smetano stepi s sladkorjem.',
      'Biskvit plastno obloži s kremom in sadjem.',
    ],
  },
  {
    id: 6,
    naziv: 'Losos z limono',
    opis: 'Na hitro pečen losos z limono in zelišči, pripravljen v petnajstih minutah.',
    kategorije: ['Glavna jed', 'Ribja jed', 'Hitro pripravljeno', 'Iz pečice'],
    slika: losos,
    alt: 'Pečen losos z rezino limone',
    cas: 20,
    tezavnost: 'Lahko',
    sestavine: ['2 fileja lososa', '1 limona', 'olivno olje', 'sol in poper', 'svež kopr'],
    koraki: [
      'Fileja posoli, popopraj in prelij z oljem.',
      'Peci 12 minut pri 200 °C.',
      'Postrezi z limono in koprom.',
    ],
  },
  {
    id: 7,
    naziv: 'Solata s kozjim sirom',
    opis: 'Svež mešani listi, topel kozji sir, orehi in malo medu.',
    kategorije: ['Solata', 'Sir', 'Vegetarijansko', 'Hitro pripravljeno'],
    slika: solata,
    alt: 'Solata s kozjim sirom in orehi',
    cas: 15,
    tezavnost: 'Lahko',
    sestavine: ['mešana solata', '150 g kozjega sira', 'pest orehov', '1 žlica medu', 'balzamični kis'],
    koraki: [
      'Sir zapeci v pečici 5 minut.',
      'Solato razporedi na krožnik in dodaj orehe.',
      'Dodaj topel sir, prelij z medom in kisom.',
    ],
  },
  {
    id: 8,
    naziv: 'Čokoladni brownie',
    opis: 'Gost, vlažen brownie z intenzivnim okusom čokolade.',
    kategorije: ['Sladica', 'Ameriška', 'Čokolada', 'Vegetarijansko', 'Iz pečice'],
    slika: brownie,
    alt: 'Kose čokoladnega brownieja',
    cas: 45,
    tezavnost: 'Lahko',
    sestavine: ['200 g čokolade', '150 g masla', '3 jajca', '150 g sladkorja', '80 g moke'],
    koraki: [
      'Čokolado in maslo stopi na pari.',
      'Vmešaj jajca, sladkor in moko.',
      'Peci 25 minut pri 180 °C.',
    ],
  },
  {
    id: 9,
    naziv: 'Piščančji curry',
    opis: 'Kremast curry s kokosovim mlekom, ki se poda k rižu ali naanu.',
    kategorije: ['Glavna jed', 'Indijska', 'Mesna jed', 'Perutnina', 'Pikantno'],
    slika: curry,
    alt: 'Skleda piščančjega curryja',
    cas: 50,
    tezavnost: 'Srednje',
    sestavine: ['500 g piščančjih prsi', '400 ml kokosovega mleka', '2 žlici curry paste', '1 čebula', 'riž'],
    koraki: [
      'Na olju prepraži čebulo in curry pasto.',
      'Dodaj narezano meso in ga zapeci.',
      'Zalij s kokosovim mlekom in kuhaj 20 minut.',
    ],
  },
  {
    id: 10,
    naziv: 'Jabolčni zavitek',
    opis: 'Tradicionalni zavitek z jabolki, cimetom in rozinami v vlečenem testu.',
    kategorije: ['Sladica', 'Avstrijska', 'Sadje', 'Iz pečice'],
    slika: zavitek,
    alt: 'Narezan jabolčni zavitek',
    cas: 80,
    tezavnost: 'Zahtevno',
    sestavine: ['1 kg jabolk', '100 g drobtin', '80 g sladkorja', 'cimet', 'vlečeno testo'],
    koraki: [
      'Jabolka naribaj in jih zmešaj s sladkorjem, cimetom in rozinami.',
      'Testo razvleci, potresi z opraženimi drobtinami in nadevom.',
      'Zvij v zavitek in peci 40 minut pri 190 °C.',
    ],
  },
]

export const tezavnosti = ['Lahko', 'Srednje', 'Zahtevno']
