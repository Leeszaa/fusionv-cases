interface PrefixSuffix {
  type: string;
  text: string | null;
}

interface Title {
  name: string;
  prefix: PrefixSuffix[];
  suffix: PrefixSuffix[];
}

interface Bearbeiter {
  name: string;
}

interface Case {
  _id: string; // MongoDB's unique identifier
  aktenzeichen: string;
  datum: string;
  status: 'open' | 'closed'; // Add as many statuses as you need
  gegen: string;
  title: Title;
  bearbeiter: Bearbeiter[];
  forensicReports: string[]; // An array of IDs of the forensic reports related to this case
  reports: string[]; // An array of IDs of the reports related to this case
  judgments: string[]; // An array of IDs of the judgments related to this case
}
