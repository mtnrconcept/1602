import { GameConfig } from "./gameSchema";

export const gameConfig: GameConfig = {
  id: "geneve_1602_cle_mere_royaume",
  title: "La Clé de la Mère Royaume",
  description:
    "Escape game narratif à Genève, nuit de l'Escalade 1602. Retrouve la clé de Saint-Pierre et sauve la ville.",
  chapters: [
    {
      id: "CH1",
      title: "Les Murmures de la Cathédrale",
      description:
        "Rencontre le crieur, décrypte la proclamation et découvre la menace savoyarde.",
      zoneIds: ["Z_CATHEDRALE"],
      isUnlockedByDefault: true
    },
    {
      id: "CH2",
      title: "Les Canons de la Vieille Ville",
      description:
        "Arme les canons, renforce la défense et ouvre un ancien passage.",
      zoneIds: ["Z_REMPARTS"]
    },
    {
      id: "CH3",
      title: "Ombres de la Ville Basse",
      description:
        "Tavernes, espionnage et refuge secret sous un jardin codé.",
      zoneIds: ["Z_VILLE_BASSE", "Z_REFUGE_HORLOGE"]
    },
    {
      id: "CH4",
      title: "La Maison de la Mère Royaume",
      description:
        "Gagne la confiance de la Mère Royaume et repousse les Savoyards.",
      zoneIds: ["Z_MERE_ROYAUME"]
    },
    {
      id: "CH5",
      title: "Les Caves de l'Horloger",
      description:
        "Labyrinthe sonore, mécanisme horloger et clé finale.",
      zoneIds: ["Z_CAVES"]
    }
  ],
  zones: [
    {
      id: "Z_CATHEDRALE",
      name: "Cathédrale Saint-Pierre",
      description:
        "Parvis, nef et vitraux symboliques. Le crieur y déclame les nouvelles.",
      chapterId: "CH1",
      mapPosition: { x: 40, y: 20 },
      puzzleIds: ["CH1_CRIEUR_PROCLAMATION", "CH1_VITRAUX_ECUSSON"],
      npcIds: ["NPC_CRIEUR"]
    },
    {
      id: "Z_REMPARTS",
      name: "Remparts & Bastions",
      description:
        "Les canons dominent la plaine ; les échelles savoyardes se préparent.",
      chapterId: "CH2",
      mapPosition: { x: 20, y: 40 },
      puzzleIds: ["CH2_CANON_TIR", "CH2_PLAN_DEFENSE"]
    },
    {
      id: "Z_VILLE_BASSE",
      name: "Ville Basse & Tavernes",
      description:
        "Le bruit des tavernes couvre les secrets chuchotés.",
      chapterId: "CH3",
      mapPosition: { x: 50, y: 60 },
      puzzleIds: ["CH3_TAVERNE_ESPION"],
      npcIds: ["NPC_TAVERNIER", "NPC_SOLDAT", "NPC_SERVANTE"]
    },
    {
      id: "Z_REFUGE_HORLOGE",
      name: "Jardin & Refuge",
      description:
        "Un cadran de fleurs codé protège l’accès à un refuge.",
      chapterId: "CH3",
      mapPosition: { x: 55, y: 55 },
      puzzleIds: ["CH3_CADRAN_FLEURS"]
    },
    {
      id: "Z_MERE_ROYAUME",
      name: "Maison de la Mère Royaume",
      description:
        "Foyer devenu bastion. Loyauté exigée.",
      chapterId: "CH4",
      mapPosition: { x: 35, y: 50 },
      puzzleIds: ["CH4_MARMITE_TANGRAM", "CH4_LANCER_MARMITE"],
      npcIds: ["NPC_MERE_ROYAUME"]
    },
    {
      id: "Z_CAVES",
      name: "Caves & Passages Secrets",
      description:
        "Couloirs humides où résonnent cloches et gouttes.",
      chapterId: "CH5",
      mapPosition: { x: 45, y: 70 },
      puzzleIds: ["CH5_LABYRINTHE_SONORE", "CH5_MECANISME_HORLOGER"],
      npcIds: ["NPC_HORLOGER"]
    }
  ],
  npcs: [
    {
      id: "NPC_CRIEUR",
      name: "Crieur de la Cathédrale",
      role: "Informateur",
      dialogueTree: [
        {
          id: "root",
          text: "Citoyen, la nuit sera longue… sais-tu ce qui se trame ?",
          choices: [
            { id: "ok", text: "Explique.", nextNodeId: "warn", trustDelta: 1 }
          ]
        },
        {
          id: "warn",
          text: "La grande clé a été déplacée. Certains parlent trop dans les tavernes.",
          choices: [{ id: "done", text: "Je m’en charge.", nextNodeId: null }]
        }
      ]
    },
    {
      id: "NPC_TAVERNIER",
      name: "Tavernier",
      role: "Rumeurs",
      dialogueTree: [
        {
          id: "root",
          text: "Qu’est-ce que tu veux savoir ?",
          choices: []
        }
      ]
    },
    {
      id: "NPC_SOLDAT",
      name: "Soldat savoyard ivre",
      role: "Espion malgré lui",
      dialogueTree: [
        {
          id: "root",
          text: "*Bafouille en savoyard…*",
          choices: []
        }
      ]
    },
    {
      id: "NPC_SERVANTE",
      name: "Servante",
      role: "Voit tout",
      dialogueTree: [
        {
          id: "root",
          text: "Je sers des verres, pas des secrets…",
          choices: []
        }
      ]
    },
    {
      id: "NPC_MERE_ROYAUME",
      name: "Mère Royaume",
      role: "Figure héroïque",
      dialogueTree: [
        {
          id: "root",
          text: "Prouve ta valeur.",
          choices: []
        }
      ]
    },
    {
      id: "NPC_HORLOGER",
      name: "Apprenti horloger",
      role: "Gardien des mécanismes",
      dialogueTree: [
        {
          id: "root",
          text: "Les dents d’engrenages ne mentent pas.",
          choices: []
        }
      ]
    }
  ],
  journalEntries: [
    {
      id: "J_ESCALADE_AVERT",
      title: "Avertissement du crieur",
      content:
        "Le crieur annonce l’ennemi aux portes. Les remparts doivent être surveillés.",
      chapterId: "CH1"
    },
    {
      id: "J_PLAN_DEF",
      title: "Plan de défense",
      content:
        "Les points sensibles : Porte-Neuve, bastion de l’Oye, moulins.",
      chapterId: "CH2"
    },
    {
      id: "J_CLE_RECUP",
      title: "Clé de Saint-Pierre récupérée",
      content:
        "La clé est entre de bonnes mains. Place au choix final sur les remparts.",
      chapterId: "CH5"
    }
  ],
  puzzles: [
    {
      id: "CH1_CRIEUR_PROCLAMATION",
      type: "TEXT_ORDER",
      title: "Proclamation du crieur",
      description:
        "Réordonne la proclamation afin qu’elle sonne juste.",
      chapterId: "CH1",
      zoneId: "Z_CATHEDRALE",
      data: {
        fragments: [
          "Citoyens de Genève,",
          "veillez aux remparts,",
          "car l'ennemi rôde,",
          "et la nuit sera longue."
        ],
        expectedOrder: [0, 1, 2, 3],
        maxAttemptsBeforeHint: 3
      },
      reward: {
        journalEntryIds: ["J_ESCALADE_AVERT"],
        unlockZoneIds: ["Z_REMPARTS"]
      }
    },
    {
      id: "CH1_VITRAUX_ECUSSON",
      type: "VISUAL_ASSEMBLY",
      title: "Vitraux & écusson",
      description: "Assemble l’aigle et la clé.",
      chapterId: "CH1",
      zoneId: "Z_CATHEDRALE",
      data: {
        slots: ["slot_1", "slot_2", "slot_4", "slot_5"],
        pieces: [
          { id: "aigle_haut", targetSlot: "slot_1" },
          { id: "cle_haut", targetSlot: "slot_2" },
          { id: "aigle_bas", targetSlot: "slot_4" },
          { id: "cle_bas", targetSlot: "slot_5" }
        ]
      },
      reward: {}
    },
    {
      id: "CH2_CANON_TIR",
      type: "SLIDER_CANON",
      title: "Le tir du bastion",
      description: "Règle l’angle, la charge et le délai.",
      chapterId: "CH2",
      zoneId: "Z_REMPARTS",
      data: {
        validRange: { angle: [32, 40], charge: [65, 80], delay: [1.0, 2.0] },
        maxAttemptsBeforeHint: 3
      },
      reward: { unlockZoneIds: ["Z_VILLE_BASSE"] }
    },
    {
      id: "CH2_PLAN_DEFENSE",
      type: "MAP_PLACEMENT",
      title: "Plan de défense",
      description: "Place les milices aux bons emplacements.",
      chapterId: "CH2",
      zoneId: "Z_REMPARTS",
      data: {
        slots: ["porte_neuve", "bastion_oye", "porte_monnaie", "treille", "moulins"],
        militiaCount: 3,
        optimalSlots: ["porte_neuve", "bastion_oye", "moulins"]
      },
      reward: {
        journalEntryIds: ["J_PLAN_DEF"],
        unlockPuzzleIds: ["CH3_TAVERNE_ESPION"]
      }
    },
    {
      id: "CH3_TAVERNE_ESPION",
      type: "DIALOGUE",
      title: "Qui parle trop ?",
      description: "Évite les soupçons, soutire le mot de passe.",
      chapterId: "CH3",
      zoneId: "Z_VILLE_BASSE",
      data: {
        questions: [
          {
            q: "Quelles rumeurs entends-tu ce soir ?",
            answers: [
              { text: "On dit que la clé a été déplacée… où ?", suspicion: 2, key: false },
              { text: "On sert encore du vin chaud ?", suspicion: 0, key: false },
              { text: "As-tu vu des échelles près des moulins ?", suspicion: -1, key: true }
            ]
          },
          {
            q: "Et du côté de Porte-Neuve ?",
            answers: [
              { text: "Silence…", suspicion: 0, key: false },
              { text: "Ils miseront sur l’ombre et la cloche.", suspicion: -1, key: true }
            ]
          }
        ],
        maxSuspicion: 3
      },
      reward: {
        items: ["MOT_DE_PASSE_REFUGE"],
        unlockZoneIds: ["Z_REFUGE_HORLOGE"]
      }
    },
    {
      id: "CH3_CADRAN_FLEURS",
      type: "RING_COMBINATION",
      title: "Cadran des vertus",
      description: "Aligne les vertus.",
      chapterId: "CH3",
      zoneId: "Z_REFUGE_HORLOGE",
      data: {
        rings: [
          ["courage", "orgueil", "peur"],
          ["foi", "doute", "indifférence"],
          ["vigilance", "lassitude", "aveuglement"]
        ],
        solution: ["courage", "foi", "vigilance"]
      },
      reward: { unlockZoneIds: ["Z_MERE_ROYAUME"] }
    },
    {
      id: "CH4_MARMITE_TANGRAM",
      type: "TANGRAM",
      title: "La marmite brisée",
      description: "Recompose la marmite.",
      chapterId: "CH4",
      zoneId: "Z_MERE_ROYAUME",
      data: {
        pieces: [
          { id: "p1", targetX: 120, targetY: 180, targetRotation: 0 },
          { id: "p2", targetX: 160, targetY: 200, targetRotation: 45 },
          { id: "p3", targetX: 190, targetY: 230, targetRotation: 90 }
        ],
        positionTolerance: 16,
        rotationTolerance: 12
      },
      reward: { unlockPuzzleIds: ["CH4_LANCER_MARMITE"] }
    },
    {
      id: "CH4_LANCER_MARMITE",
      type: "TARGET_SHOOT",
      title: "Depuis la fenêtre",
      description: "Vise les porteurs du symbole de la clé.",
      chapterId: "CH4",
      zoneId: "Z_MERE_ROYAUME",
      data: {
        waves: [
          {
            enemies: [
              { type: "savoyard", isTarget: false },
              { type: "espion", isTarget: true },
              { type: "savoyard", isTarget: false },
              { type: "espion", isTarget: true }
            ],
            requiredHitsOnTargets: 2,
            maxCollateralHits: 1,
            durationMs: 15000
          }
        ]
      },
      reward: { unlockZoneIds: ["Z_CAVES"] }
    },
    {
      id: "CH5_LABYRINTHE_SONORE",
      type: "AUDIO_MAZE",
      title: "Couloirs de la cloche",
      description: "Suis la bonne séquence.",
      chapterId: "CH5",
      zoneId: "Z_CAVES",
      data: {
        grid: { width: 5, height: 5, start: [0, 2], end: [4, 2] },
        path: [
          [0, 2],
          [1, 2],
          [2, 2],
          [3, 2],
          [4, 2]
        ],
        soundCues: { correctStep: "🔔", wrongStep: "💧" },
        maxErrors: 4
      },
      reward: { unlockPuzzleIds: ["CH5_MECANISME_HORLOGER"] }
    },
    {
      id: "CH5_MECANISME_HORLOGER",
      type: "GEAR_RATIO",
      title: "Le cœur de l’horloge",
      description: "Obtiens le bon rapport.",
      chapterId: "CH5",
      zoneId: "Z_CAVES",
      data: {
        grandGearTeeth: 144,
        gears: [
          { id: "g1", teeth: 12 },
          { id: "g2", teeth: 24 },
          { id: "g3", teeth: 18 },
          { id: "g4", teeth: 36 }
        ],
        targetRatio: 12,
        tolerance: 0
      },
      reward: { items: ["CLE_SAINT_PIERRE"], journalEntryIds: ["J_CLE_RECUP"] }
    }
  ]
};
