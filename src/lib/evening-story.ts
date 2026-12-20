import type { LandingLanguage } from './landing-languages'

type Scene = { thought: string; action: string }
type EveningStory = {
  heading: string
  scenes: [Scene, Scene, Scene]
}

export const eveningStory: Record<LandingLanguage, EveningStory> = {
  en: {
    heading: 'Does this sound familiar?',
    scenes: [
      { thought: '“Just checking the time”', action: 'Twenty minutes later, you’re still scrolling.' },
      { thought: '“Time for a break”', action: 'You start a 10-minute pause in Unloops and put your phone down.' },
      { thought: '“Two pages will do”', action: 'You reach for the book on your nightstand.' },
    ],
  },
  pl: {
    heading: 'Brzmi znajomo?',
    scenes: [
      { thought: '„Tylko sprawdzę godzinę”', action: 'Mija dwadzieścia minut, a Ty wciąż scrollujesz.' },
      { thought: '„Czas na przerwę”', action: 'Włączasz 10-minutową przerwę w Unloops i odkładasz telefon.' },
      { thought: '„Dwie strony wystarczą”', action: 'Sięgasz po książkę ze stolika nocnego.' },
    ],
  },
  'pt-PT': {
    heading: 'Isto soa-te familiar?',
    scenes: [
      { thought: '«Só vou ver as horas»', action: 'Vinte minutos depois, ainda estás a fazer scroll.' },
      { thought: '«Vou fazer uma pausa»', action: 'Fazes uma pausa de 10 minutos no Unloops e pousas o telemóvel.' },
      { thought: '«Duas páginas chegam»', action: 'Pegas no livro que está na mesa de cabeceira.' },
    ],
  },
  tr: {
    heading: 'Tanıdık geldi mi?',
    scenes: [
      { thought: '“Sadece saate bakacağım”', action: 'Yirmi dakika geçti, hâlâ ekranı kaydırıyorsun.' },
      { thought: '“Biraz ara vereyim”', action: 'Unloops’ta 10 dakikalık bir mola başlatıp telefonu bırakıyorsun.' },
      { thought: '“İki sayfa yeter”', action: 'Komodinin üzerindeki kitabı eline alıyorsun.' },
    ],
  },
}
