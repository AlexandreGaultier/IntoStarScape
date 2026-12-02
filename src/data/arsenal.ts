export type ArsenalStep =
  | {
      kind: 'move'
      squares: number
    }
  | {
      kind: 'action'
      label: string
      detail: string
      notes?: string[]
    }

export interface ArsenalSuite {
  id: 'A' | 'B'
  steps: ArsenalStep[]
}

export interface ArsenalWeapon {
  id: string
  name: string
  cooldown?: number
  noType?: boolean
  suites: ArsenalSuite[]
}

export interface ArsenalCategory {
  id: string
  title: string
  weapons: ArsenalWeapon[]
}

export interface ArmorEntry {
  id: string
  name: string
  reduction: string
  plates: number
  type: string
  bonus: string
  compatible?: string
}

function move(squares: number): ArsenalStep {
  return { kind: 'move', squares }
}

function action(label: string, detail: string, ...notes: string[]): ArsenalStep {
  if (notes.length === 0) return { kind: 'action', label, detail }
  return { kind: 'action', label, detail, notes }
}

function suite(id: 'A' | 'B', steps: ArsenalStep[]): ArsenalSuite {
  return { id, steps }
}

export function moveLabel(squares: number): string {
  if (squares <= 1) return `Jusqu’à ${squares} case`
  return `Jusqu’à ${squares} cases`
}

export const weaponCategories: ArsenalCategory[] = [
  {
    id: 'distance-legere',
    title: 'Distance légère',
    weapons: [
      {
        id: 'pistolet',
        name: 'Pistolet',
        suites: [
          suite('A', [move(4), action('Tir', '2 DGT · Portée 3')]),
          suite('B', [move(2), action('Tir', '4 DGT · Portée 2')]),
        ],
      },
      {
        id: 'mitraillette',
        name: 'Mitraillette',
        suites: [
          suite('A', [move(3), action('Tir', '4 DGT · Portée 4')]),
          suite('B', [
            move(2),
            action('Tir', '2 DGT · Portée 4'),
            move(2),
            action('Tir', '2 DGT · Portée 4'),
          ]),
        ],
      },
      {
        id: 'fusil-pompe',
        name: 'Fusil à pompe',
        suites: [
          suite('A', [move(3), action('Tir', '6 DGT · Portée 2', 'Repousse de 1 case')]),
          suite('B', [
            move(2),
            action('Tir', '4 DGT · Portée 2', 'Repousse tous les ennemis adjacents d’1 case'),
          ]),
        ],
      },
      {
        id: 'fusil-assaut',
        name: 'Fusil d’assaut',
        suites: [
          suite('A', [move(3), action('Tir', '6 DGT · Portée 5')]),
          suite('B', [
            move(2),
            action(
              'Grenade',
              'Portée 4',
              '3 DGT sur la case ciblée · 2 DGT sur les cases adjacentes',
            ),
          ]),
        ],
      },
    ],
  },
  {
    id: 'distance-lourde',
    title: 'Distance lourde',
    weapons: [
      {
        id: 'sniper',
        name: 'Sniper',
        suites: [
          suite('A', [move(1), action('Tir', '10 DGT · Portée 8', 'Sur la première cible')]),
          suite('B', [
            move(1),
            action('Tir', '6 DGT · Portée 8', 'Traverse la première cible et touche celle derrière'),
          ]),
        ],
      },
      {
        id: 'lance-roquettes',
        name: 'Lance-roquettes',
        cooldown: 5,
        suites: [
          suite('A', [
            move(1),
            action('Roquette', '7 DGT · Portée 5', 'Sur la case ciblée et les zones adjacentes'),
          ]),
        ],
      },
      {
        id: 'fusil-grappin',
        name: 'Fusil à grappin',
        cooldown: 3,
        noType: true,
        suites: [
          suite('A', [move(4), action('Grappin', '3 DGT · Portée 5', 'Se déplace jusqu’à la cible')]),
          suite('B', [move(2), action('Grappin', '3 DGT · Portée 5', 'Attire la cible jusqu’à soi')]),
        ],
      },
    ],
  },
  {
    id: 'soin',
    title: 'Soin',
    weapons: [
      {
        id: 'pistolet-medical',
        name: 'Pistolet médical',
        noType: true,
        suites: [
          suite('A', [
            move(4),
            action('Tir', '1 DGT · Portée 3', 'Soigne 4 PV à soi ou à un allié'),
          ]),
          suite('B', [move(3), action('Transfert', '4 boucliers', 'De la cible vers le tireur')]),
        ],
      },
      {
        id: 'sceptre-regenerant',
        name: 'Sceptre régénérant',
        noType: true,
        suites: [
          suite('A', [move(2), action('Soin', '6 PV · Portée 4', 'À soi ou à un allié')]),
          suite('B', [move(1), action('Soin', '3 PV', 'À tous les alliés adjacents')]),
        ],
      },
      {
        id: 'extracteur-bouclier',
        name: 'Extracteur de bouclier',
        cooldown: 3,
        noType: true,
        suites: [
          suite('A', [
            move(3),
            action('Vol de bouclier', '4 charges · Portée 4', 'Les ajoute aux siennes'),
          ]),
          suite('B', [
            move(2),
            action(
              'Vol de bouclier',
              '2 charges · Portée 5',
              'Donne 2 boucliers à un allié adjacent à la cible',
            ),
          ]),
        ],
      },
    ],
  },
  {
    id: 'corps-a-corps',
    title: 'Corps à corps',
    weapons: [
      {
        id: 'lame-energetique',
        name: 'Lame énergétique',
        suites: [
          suite('A', [move(4), action('Attaque', '4 DGT · Portée 1')]),
          suite('B', [move(2), action('Attaque', '7 DGT · Portée 1'), action('Recul', 'D’1 case')]),
        ],
      },
      {
        id: 'marteau-cinetique',
        name: 'Marteau cinétique',
        suites: [
          suite('A', [move(2), action('Attaque', '8 DGT · Portée 1')]),
          suite('B', [
            move(4),
            action(
              'Attaque',
              '5 DGT · Portée 4',
              'Frappe le premier ennemi rencontré et traverse sa case',
            ),
          ]),
        ],
      },
      {
        id: 'gantelets-assaut',
        name: 'Gantelets d’assaut',
        suites: [
          suite('A', [
            move(3),
            action('Attaque', '3 DGT · Portée 1', 'Peut attaquer deux cibles différentes'),
          ]),
          suite('B', [
            move(1),
            action('Attaque', '6 DGT · Portée 1', 'Si la cible est vaincue : +2 déplacements'),
          ]),
        ],
      },
      {
        id: 'lance-energetique',
        name: 'Lance énergétique',
        suites: [
          suite('A', [move(2), action('Attaque', '5 DGT · Portée 2')]),
          suite('B', [move(1), action('Attaque', '7 DGT · Portée 3', 'En ligne')]),
        ],
      },
      {
        id: 'disque-tranchant',
        name: 'Disque tranchant',
        suites: [
          suite('A', [move(3), action('Lancer', '4 DGT · Portée 3', 'Revient automatiquement')]),
          suite('B', [
            move(1),
            action('Lancer', '3 DGT · Portée 2', '3 rebonds maximum (portée 2)'),
          ]),
        ],
      },
    ],
  },
]

export const armors: ArmorEntry[] = [
  {
    id: 'combinaison-explorateur',
    name: 'Combinaison explorateur',
    reduction: '−1 DGT',
    plates: 2,
    type: 'Légère',
    bonus: '+1 Perception',
    compatible: 'Distances légères et corps à corps',
  },
  {
    id: 'armure-furtive',
    name: 'Armure furtive',
    reduction: '−1 DGT',
    plates: 2,
    type: 'Légère',
    bonus: '+1 Sang-froid',
  },
  {
    id: 'armure-standard',
    name: 'Armure standard',
  reduction: '−2 DGT',
  plates: 3,
  type: 'Tactique',
    bonus: 'Aucun',
    compatible: 'Distances légères, lourdes, corps à corps et soins',
  },
  {
    id: 'armure-energetique',
    name: 'Armure énergétique',
    reduction: '0 DGT',
    plates: 2,
    type: 'Tactique',
    bonus: '+5 Bouclier',
    compatible: 'Distances légères, lourdes, corps à corps et soins',
  },
  {
    id: 'exo-armure',
    name: 'Exo-armure',
    reduction: '−3 DGT',
    plates: 5,
    type: 'Lourde',
    bonus: '−3 Dépl.',
    compatible: 'Distances légères et corps à corps',
  }
]
