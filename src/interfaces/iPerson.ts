interface Person {
  _id: string; // MongoDB's unique identifier
  name: string;
  alias: string;
  telefonnummer: string;
  geschlecht: string;
  geburtsdatum: string;
  social: string;
  cases: string[]; // An array of IDs of the cases related to this person
  speedtickets: string[]; // An array of IDs of the speed tickets related to this person
  weapons: string[]; // An array of IDs of the weapons related to this person
  pictures: string[]; // An array of IDs of the pictures related to this person
  cross_references: string[]; // An array of IDs of the cross references related to this person
  comment: string;
  wanted_infos: string;
}
