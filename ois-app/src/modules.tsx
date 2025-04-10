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
      description: "Toilettes communes",
      cost: 15000,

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
      missionTypes: allMissionTypes,
    } as SubModule,
    toilet_dry: {
      name: "Toilette sèche",
      description: "Toilettes sèches",
      cost: 1000,

      presencePoint: {
        [kpi.wellbeing]: 25,
        [kpi.security]: 5,
        [kpi.ecology]: 5,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 20,
        [kpi.security]: 0,
        [kpi.ecology]: 2,
        [kpi.efficiency]: 0,
      },
      missionTypes: [MissionType.research],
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
    shower_individual: {
      name: "Douches individuelles",
      description: "Douches individuelles",
      cost: 31000,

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
  },
  [ModuleType.rest]: {
    bed_bunk: {
      name: "Lit superposé",
      description: "Lit superposé",
      cost: 5000,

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
    bed_double: {
      name: "Lit double",
      description: "Lit double",
      cost: 3500,

      presencePoint: {
        [kpi.wellbeing]: 25,
        [kpi.security]: 5,
        [kpi.ecology]: 5,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 20,
        [kpi.security]: 0,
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
      description: "Lit simple",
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
      description: "Matelas gonflable",
      cost: 500,

      presencePoint: {
        [kpi.wellbeing]: 25,
        [kpi.security]: 5,
        [kpi.ecology]: 10,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 20,
        [kpi.security]: 0,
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
      description: "Salle de repos commune",
      cost: 30000,

      presencePoint: {
        [kpi.wellbeing]: 25,
        [kpi.security]: 5,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 5,
      },
      upgradePoint: {
        [kpi.wellbeing]: 20,
        [kpi.security]: 0,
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
      description: "Salle de sport",
      cost: 50000,

      presencePoint: {
        [kpi.wellbeing]: 25,
        [kpi.security]: 5,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 5,
      },
      upgradePoint: {
        [kpi.wellbeing]: 20,
        [kpi.security]: 0,
        [kpi.ecology]: 0,
        [kpi.efficiency]: -2,
      },
      missionTypes: [
        MissionType.supply,
        MissionType.freight,
        MissionType.research,
      ],
    } as SubModule,

    /*
      music_room: "Salle de musique",
      game_room: "Salle de jeux",
      cinema_room: "Salle de cinéma",*/
  },
  [ModuleType.technic]: {
    research_lab: {
      name: "Labo de recherche",
      description: "Labo polyvalent",
      cost: 150000,

      presencePoint: {
        [kpi.wellbeing]: 25,
        [kpi.security]: 5,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 15,
      },
      upgradePoint: {
        [kpi.wellbeing]: 20,
        [kpi.security]: 0,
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
        [kpi.efficiency]: 20,
      },
      upgradePoint: {
        [kpi.wellbeing]: 0,
        [kpi.security]: 2,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 5,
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
};
