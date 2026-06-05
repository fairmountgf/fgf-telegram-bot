export type EquipmentOption =
  | '1/2 Ton Pickup'
  | '3/4 Ton Pickup'
  | '1 Ton Pickup'
  | 'Flatbed Trailer'
  | 'Gooseneck Trailer'
  | 'Hotshot Trailer (40ft)';

export interface Step1Data {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
}

export interface Step2Data {
  equipmentType: EquipmentOption;
  currentLocation: string;
  yearsExperience: string;
}

export interface Step3Data {
  agreedToTerms: boolean;
}

export type AllFormData = Partial<Step1Data & Step2Data & Step3Data>;
