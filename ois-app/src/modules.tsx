import {
  allMissionTypes,
  kpi,
  MissionType,
  ModuleType,
  SubModule,
} from "./types";

export const ModuleTypeSubModules = {
  [ModuleType.hygiene]: {
    toilet_standard: {
      name: "Toilettes",
      description: "Toilettes classiques, plutôt confortables",
      cost: 15000,

      presencePoint: {
        [kpi.wellbeing]: 25,
        [kpi.security]: 15,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 20,
        [kpi.security]: 10,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      missionTypes: allMissionTypes,
    } as SubModule,
    toilet_dry: {
      name: "Toilette sèche",
      description: "Toilettes sèches",
      cost: 1000,

      presencePoint: {
        [kpi.wellbeing]: 15,
        [kpi.security]: 5,
        [kpi.ecology]: 5,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 10,
        [kpi.security]: 5,
        [kpi.ecology]: 2,
        [kpi.efficiency]: 0,
      },
      missionTypes: [MissionType.research],
    } as SubModule,
    bucket: {
      name: "Seau",
      description: "Juste un seau",
      cost: 100,

      presencePoint: {
        [kpi.wellbeing]: -20,
        [kpi.security]: -20,
        [kpi.ecology]: 50,
        [kpi.efficiency]: -20,
      },
      upgradePoint: {
        [kpi.wellbeing]: -10,
        [kpi.security]: -5,
        [kpi.ecology]: 30,
        [kpi.efficiency]: -5,
      },
      missionTypes: allMissionTypes,
    } as SubModule,
    shower_shared: {
      name: "Douche commune",
      description: "Douches communes",
      cost: 30000,

      presencePoint: {
        [kpi.wellbeing]: 25,
        [kpi.security]: 5,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 10,
        [kpi.security]: 0,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      missionTypes: [
        MissionType.supply,
        MissionType.freight,
        MissionType.research,
      ],
    } as SubModule,
    shower_individual: {
      name: "Douches individuelles",
      description: "Douches individuelles",
      cost: 31000,

      presencePoint: {
        [kpi.wellbeing]: 35,
        [kpi.security]: 20,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 35,
        [kpi.security]: 15,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      missionTypes: [
        MissionType.supply,
        MissionType.freight,
        MissionType.research,
      ],
    } as SubModule,
  },
  [ModuleType.rest]: {
    bed_bunk: {
      name: "Lit superposé",
      description: "Lit superposé",
      cost: 5000,

      presencePoint: {
        [kpi.wellbeing]: 20 * 2,
        [kpi.security]: 10,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 10 * 2,
        [kpi.security]: -5,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      missionTypes: [
        MissionType.supply,
        MissionType.freight,
        MissionType.research,
      ],
    } as SubModule,
    bed_double: {
      name: "Lit double",
      description: "Lit doubles",
      cost: 3500,

      presencePoint: {
        [kpi.wellbeing]: 20,
        [kpi.security]: 5,
        [kpi.ecology]: 5,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 10,
        [kpi.security]: -10,
        [kpi.ecology]: 2,
        [kpi.efficiency]: 0,
      },
      missionTypes: [
        MissionType.supply,
        MissionType.freight,
        MissionType.research,
      ],
    } as SubModule,
    bed_single: {
      name: "Lit simple",
      description: "Lits simples",
      cost: 2000,

      presencePoint: {
        [kpi.wellbeing]: 25,
        [kpi.security]: 5,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 20,
        [kpi.security]: 0,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      missionTypes: [
        MissionType.supply,
        MissionType.freight,
        MissionType.research,
      ],
    } as SubModule,
    air_matress: {
      name: "Matelas gonflable",
      description: "Matelas gonflables posés par terre",
      cost: 500,

      presencePoint: {
        [kpi.wellbeing]: 10,
        [kpi.security]: -10,
        [kpi.ecology]: 10,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 5,
        [kpi.security]: -20,
        [kpi.ecology]: 5,
        [kpi.efficiency]: 0,
      },
      missionTypes: [
        MissionType.supply,
        MissionType.freight,
        MissionType.research,
      ],
    } as SubModule,
    common_room: {
      name: "Salle de repos",
      description: "Tables, canapés, télé",
      cost: 30000,

      presencePoint: {
        [kpi.wellbeing]: 150,
        [kpi.security]: 100,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 5,
      },
      upgradePoint: {
        [kpi.wellbeing]: 50,
        [kpi.security]: -20,
        [kpi.ecology]: 0,
        [kpi.efficiency]: -2,
      },
      missionTypes: [
        MissionType.supply,
        MissionType.freight,
        MissionType.research,
      ],
    } as SubModule,
  },
  [ModuleType.hobbies]: {
    workout_room: {
      name: "Salle de sport",
      description: "Possède des machines de fitness",
      cost: 50000,

      presencePoint: {
        [kpi.wellbeing]: 200,
        [kpi.security]: -20,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 5,
      },
      upgradePoint: {
        [kpi.wellbeing]: 60,
        [kpi.security]: -10,
        [kpi.ecology]: 0,
        [kpi.efficiency]: -2,
      },
      missionTypes: [
        MissionType.supply,
        MissionType.freight,
        MissionType.research,
      ],
    } as SubModule,
    music_room: {
      name: "Studio de musique",
      description: "Possède des instruments de musique",
      cost: 30000,

      presencePoint: {
        [kpi.wellbeing]: 100,
        [kpi.security]: -20,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 60,
        [kpi.security]: -30,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      missionTypes: allMissionTypes,
    } as SubModule,
    game_room: {
      name: "Salle de jeux",
      description: "Pour jouer à des jeux-vidéo ou des jeux de société",
      cost: 25000,

      presencePoint: {
        [kpi.wellbeing]: 100,
        [kpi.security]: 10,
        [kpi.ecology]: 0,
        [kpi.efficiency]: -10,
      },
      upgradePoint: {
        [kpi.wellbeing]: 60,
        [kpi.security]: 20,
        [kpi.ecology]: 0,
        [kpi.efficiency]: -20,
      },
      missionTypes: allMissionTypes,
    } as SubModule,
    cinema_studio: {
      name: "Studio cinema",
      description: "Possède l'équipement cinématographique de base",
      cost: 30000,

      presencePoint: {
        [kpi.wellbeing]: 100,
        [kpi.security]: -20,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 60,
        [kpi.security]: -30,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      missionTypes: allMissionTypes,
    } as SubModule,
  },
  [ModuleType.technic]: {
    research_lab: {
      name: "Labo de recherche",
      description: "Labo polyvalent",
      cost: 150000,

      presencePoint: {
        [kpi.wellbeing]: 25,
        [kpi.security]: 50,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 15,
      },
      upgradePoint: {
        [kpi.wellbeing]: 20,
        [kpi.security]: 10,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      missionTypes: [MissionType.research],
    } as SubModule,
    warehouses: {
      name: "Espace de stockage",
      description: "Espace de stockage",
      cost: 50000,

      presencePoint: {
        [kpi.wellbeing]: 0,
        [kpi.security]: 5,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 150,
      },
      upgradePoint: {
        [kpi.wellbeing]: 0,
        [kpi.security]: 2,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 100,
      },
      missionTypes: [MissionType.supply, MissionType.freight],
    } as SubModule,
    garage: {
      name: "Garage",
      description: "Garage",
      cost: 15000,

      presencePoint: {
        [kpi.wellbeing]: 0,
        [kpi.security]: 5,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 20,
      },
      upgradePoint: {
        [kpi.wellbeing]: 0,
        [kpi.security]: 2,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 5,
      },
      missionTypes: [MissionType.freight],
    } as SubModule,
    computer_lab: {
      name: "Labo informatique",
      description: "Labo informatique",
      cost: 15000,

      presencePoint: {
        [kpi.wellbeing]: 5,
        [kpi.security]: 5,
        [kpi.ecology]: -10,
        [kpi.efficiency]: 20,
      },
      upgradePoint: {
        [kpi.wellbeing]: 1,
        [kpi.security]: 2,
        [kpi.ecology]: -2,
        [kpi.efficiency]: 5,
      },
      missionTypes: [MissionType.research],
    } as SubModule,
    scientific_machine_room: {
      name: "Salle de machines scientifiques",
      description: "Salle de machines scientifiques",
      cost: 100000,

      presencePoint: {
        [kpi.wellbeing]: -10,
        [kpi.security]: 15,
        [kpi.ecology]: -5,
        [kpi.efficiency]: 50,
      },
      upgradePoint: {
        [kpi.wellbeing]: -2,
        [kpi.security]: 2,
        [kpi.ecology]: -1,
        [kpi.efficiency]: 5,
      },
      missionTypes: [MissionType.research],
    } as SubModule,
  },
  [ModuleType.utilities]: {
    water_recycler: {
      name: "Récupérateur d'eau",
      description: "Recycle l'eau et les urines",
      cost: 100000,

      presencePoint: {
        [kpi.wellbeing]: 10,
        [kpi.security]: 100,
        [kpi.ecology]: 100,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 5,
        [kpi.security]: 10,
        [kpi.ecology]: 10,
        [kpi.efficiency]: 0,
      },
      missionTypes: allMissionTypes,
      
    } as SubModule,
    air_filter: {
      name: "Filtre d'air",
      description: "Filtre d'air commun",
      cost: 80000,

      presencePoint: {
        [kpi.wellbeing]: 10,
        [kpi.security]: -10,          
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 5,
        [kpi.security]: -20,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      missionTypes: allMissionTypes,
      
    } as SubModule,
    trashcan: {
      name: "Poubelle",
      description: "Grandes poubelles",
      cost: 10000,

      presencePoint: {
        [kpi.wellbeing]: 10,
        [kpi.security]: 10,
        [kpi.ecology]: 10,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 5,
        [kpi.security]: 20,
        [kpi.ecology]: 10,
        [kpi.efficiency]: 0,
      },
      missionTypes: allMissionTypes,
      
    } as SubModule,
    solar_panels: {
      name: "Panneaux solaires",
      description: "Produisent de l'electricité en été",
      cost: 50000,

      presencePoint: {
        [kpi.wellbeing]: 10,
        [kpi.security]: -10,
        [kpi.ecology]: 150,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 5,
        [kpi.security]: -5,
        [kpi.ecology]: 50,
        [kpi.efficiency]: 0,
      },
      missionTypes: allMissionTypes,
      
    } as SubModule,
    diesel_generator: {
      name: "Générateur diesel",
      description: "Produit de l'électricité toute l'année",
      cost: 20000,

      presencePoint: {
        [kpi.wellbeing]: 10,
        [kpi.security]: -10,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 5,
        [kpi.security]: -20,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      missionTypes: allMissionTypes,
      
    } as SubModule,
  }
};
