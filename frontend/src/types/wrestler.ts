export interface Wrestler {
  id: number;

  ring_name: string;
  real_name: string;
  nickname: string;

  age: number;
  gender: string;
  alignment: string;

  brand: number | null;
  brand_name?: string;

  mic_skill: number;
  in_ring_skill: number;
  charisma: number;
  stamina: number;
  technical_skill: number;
  hardcore_skill: number;
  aerial_skill: number;

  popularity: number;
  morale: number;

  injured: boolean;
  injury_days_remaining: number;

  active: boolean;
  retired: boolean;

  salary: number;
  merchandise_sales: number;

  contract_end_date: string | null;

  wins: number;
  losses: number;
}
