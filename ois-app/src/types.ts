export type StationData = {
  operationName: string;
  nbPersonnes: number;
  money: number;
  mission: {
    description: string;
    type: MissionType;
  }
};

// Version avec des modules (en accords avec qu'a dit le prof)
export type StationContentData = Module[];

export enum MissionType {
  supply, freight, research
}

export const allMissionTypes = Object.values(MissionType) as MissionType[];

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
  missionTypes: MissionType[];
};

export enum ModuleType {
  hygiene = "Hygiene",
  rest = "Rest",
  hobbies = "Hobbies",
  technic = "Technique",
  utilities = "Utilitaires",
}


export type SubModule = {
  name: string;
  description: string;
  cost: number;
  
  presencePoint: {
    [key in kpi]: number;
  },
  upgradePoint: {
    [key in kpi]: number;
  },
  missionTypes: MissionType[];
}

export enum kpi {
  wellbeing, security, ecology, efficiency
}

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
