interface ForensicReport {
  _id: string; // MongoDB's unique identifier
  caseId: string; // The ID of the case this forensic report is related to
  date: string; // The date the forensic report was created
  examiner: string; // The name of the person who examined the evidence
  evidence: string; // A description of the evidence
  findings: string; // The examiner's findings
}

interface Report {
  _id: string; // MongoDB's unique identifier
  caseId: string; // The ID of the case this report is related to
  date: string; // The date the report was created
  officer: string; // The name of the officer who created the report
  details: string; // The details of the report
}

interface Judgment {
  _id: string; // MongoDB's unique identifier
  caseId: string; // The ID of the case this judgment is related to
  date: string; // The date the judgment was made
  judge: string; // The name of the judge who made the judgment
  verdict: string; // The verdict of the judgment
  sentence: string; // The sentence of the judgment
}
