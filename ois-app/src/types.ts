export type StationData = {
  operationName: string;
  nbPersonnes: number;
  money: number;
  mission: string[];
};

// Version avec des modules (en accords avec qu'a dit le prof)
export type StationContentData = {
  hygiene: Module[];
  rest: Module[];
  hobbies: Module[];
};

export type Module = {
  title: string;
  description: string;
  nbEquipement: number;
  lvl: number;
  cost: number;
  type: string;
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
