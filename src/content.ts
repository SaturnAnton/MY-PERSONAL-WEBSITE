export const NAME = 'Antongiulio Donno'
export const ROLE = 'Computer Engineering Student at PoliTo'
export const LOCATION = 'Verona, Italy'

// Indirizzo di contatto: finché è vuoto, i link email non vengono mostrati.
export const EMAIL = 'antongiuliodonno1@gmail.com'
export const GITHUB_URL = 'https://github.com/SaturnAnton'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/antongiulio-donno-1a92293a8/'
export const INSTAGRAM_URL = 'https://www.instagram.com/_antongiulio.d'

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About me', to: '/aboutme' },
  { label: 'Projects', to: '/projects' },
]

export type Project = {
  repo: string
  description: string
  language: string
  /** lingua della descrizione, se diversa dall'inglese */
  lang?: 'it'
}

// Nomi, descrizioni e linguaggi come appaiono su GitHub.
export const PROJECTS: Project[] = [
  {
    repo: 'MY-PERSONAL-WEBSITE',
    description: 'My personal website',
    language: 'TypeScript',
  },
  {
    repo: 'muse-gadget-sdk',
    description: 'Fork with M5Stack Cardputer v1.1 support (merged upstream in PR #705) and a tts-cardputer-v11 branch adding spoken replies via Unreal Speech. Hardware-verified.',
    language: 'C',
  },
  {
    repo: 'DoorKey-Minigrid',
    description: "Modelli visuali e linguistici per definire il comportamento di agenti intelligenti: tesi di laurea triennale in Informatica presso l'Università di Verona.",
    language: 'Python',
    lang: 'it',
  },
  {
    repo: 'ArduinoFlight',
    description: 'ArduinoFlight is a DIY desktop flight tracker using an ESP32 and a 16x2 LCD to display real-time ADS-B aircraft data from the OpenSky Network API.',
    language: 'C++',
  },
  {
    repo: 'DistShift-Minigrid_Q-Learning',
    description: 'A Tabular Q-Learning implementation for the MiniGrid DistShift environment. Trains an RL agent to safely navigate towards a goal while avoiding lava hazards.',
    language: 'Python',
  },
  {
    repo: 'Empty-Minigrid_Q-Learning',
    description: 'A lightweight implementation of the Tabular Q-Learning algorithm to train an agent and visualize its performance in the Gymnasium-based MiniGrid Empty environment.',
    language: 'Python',
  },
]
