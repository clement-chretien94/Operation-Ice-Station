export type StationData = {
  operationName: string;
  nbPersonnes: number;
  money: number;
  mission: string[];
};

// Version avec des modules (en accords avec qu'a dit le prof)
export type StationContentData = Module[];

export type Module = {
  title: string;
  description: string;
  nbEquipement: number;
  lvl: number;
  cost: number;
  type: ModuleType;
  presencePoint?: {
    [key in kpi]: number;
  };
  upgradePoint?: {
    [key in kpi]: number;
  };
};

export enum ModuleType {
  hygiene = "Hygiene",
  rest = "Rest",
  hobbies = "Hobbies",
  technic = "Technique",
}


export type SubModule = {
  name: string;
  description: string;
  cost: number;

  presencePoint: {
    [key in kpi]: number;
  }
  upgradePoint: {
    [key in kpi]: number;
  }
  
}
export enum kpi {
  wellbeing, security, ecology, efficiency
}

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
      
    } as SubModule,
    toilet_dry: {
      name: "Toilette sèche",
      description: "Toilettes sèches",
      cost: 1000,
      presencePoint: {
        [kpi.wellbeing]: 10,
        [kpi.security]: 5,
        [kpi.ecology]: 10,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 1,
        [kpi.security]: 0,
        [kpi.ecology]: 1,
        [kpi.efficiency]: 0,
      },
    } as SubModule,
    shower_shared: {
      name: "Douche commune",
      description: "Douches communes",
      cost: 30000,
      presencePoint: {
        [kpi.wellbeing]: 10,
        [kpi.security]: -2,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 2,
        [kpi.security]: 0,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
    } as SubModule,
    shower_individual: {
      name: "Douches individuelles",
      description: "Douches individuelles",
      cost: 31000,
      presencePoint: {
        [kpi.wellbeing]: 40,
        [kpi.security]: 15,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 15,
        [kpi.security]: 0,
        [kpi.ecology]: 0,
        [kpi.efficiency]: 0,
      },
    } as SubModule,
  },
  [ModuleType.rest]: {
    bed_bunk: {
      name: "Lit superposé",
      description: "Lit superposé",
      cost: 5000,
      presencePoint: {
        [kpi.wellbeing]: 10,
        [kpi.security]: 5,
        [kpi.ecology]: 10,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 1,
        [kpi.security]: 0,
        [kpi.ecology]: 1,
        [kpi.efficiency]: 0,
      },
    } as SubModule,
    bed_double: {
      name: "Lit double",
      description: "Lit double",
      cost: 3500,
      presencePoint: {
        [kpi.wellbeing]: 10,
        [kpi.security]: 5,
        [kpi.ecology]: 10,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 1,
        [kpi.security]: 0,
        [kpi.ecology]: 1,
        [kpi.efficiency]: 0,
      },
    } as SubModule,
    bed_single: {
      name: "Lit simple",
      description: "Lit simple",
      cost: 2000,
      presencePoint: {
        [kpi.wellbeing]: 10,
        [kpi.security]: 5,
        [kpi.ecology]: 10,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 1,
        [kpi.security]: 0,
        [kpi.ecology]: 1,
        [kpi.efficiency]: 0,
      },
    } as SubModule,
    air_matress: {
      name: "Matelas gonflable",
      description: "Matelas gonflable",
      cost: 500,
      presencePoint: {
        [kpi.wellbeing]: 10,
        [kpi.security]: 5,
        [kpi.ecology]: 10,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 1,
        [kpi.security]: 0,
        [kpi.ecology]: 1,
        [kpi.efficiency]: 0,
      },
    } as SubModule,
    common_room: {
      name: "Salle de repos",
      description: "Salle de repos commune",
      cost: 30000,
      presencePoint: {
        [kpi.wellbeing]: 10,
        [kpi.security]: 5,
        [kpi.ecology]: 10,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 1,
        [kpi.security]: 0,
        [kpi.ecology]: 1,
        [kpi.efficiency]: 0,
      },
    } as SubModule,
  },
  [ModuleType.hobbies]: {
    workout_room: {
      name: "Salle de sport",
      description: "Salle de sport",
      cost: 50000,
      presencePoint: {
        [kpi.wellbeing]: 10,
        [kpi.security]: 5,
        [kpi.ecology]: 10,
        [kpi.efficiency]: 0,
      },
      upgradePoint: {
        [kpi.wellbeing]: 1,
        [kpi.security]: 0,
        [kpi.ecology]: 1,
        [kpi.efficiency]: 0,
      },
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
        [kpi.wellbeing]: 10,
        [kpi.security]: 5,
        [kpi.ecology]: 10,
      },
      upgradePoint: {
        [kpi.wellbeing]: 1,
        [kpi.security]: 0,
        [kpi.ecology]: 1,
      },
    } as SubModule,
  }
};
// Version avec des valeurs (pas en accords avec qu'a dit le prof)

// export type StationContentData = {
//   hygiene: Hygienne;
//   rest: Rest;
//   hobbies: Hobbies;
// };

// export type Hygienne = {
//   toilet: number;
//   shower: number;
// };

// export type Rest = {
//   sleeping: number;
//   resting: number;
// };

// export type Hobbies = {
//   sport: number;
//   leisure: number;
// };
