interface User {
  _id?: string; // MongoDB's unique identifier
  username: string;
  password?: string; // Make sure to hash passwords, don't store them as plain text
  groups: string[]; // The ID of the group this user belongs to
  personFile: string;
  isOnline?: boolean;
  markedCases?: string[]; // An array of IDs of the cases this user has marked
  tasks?: string[]; // An array of IDs of the tasks this user has been assigned
}
