export interface Claim {
  claimId: string;
  patientId: string;
  submissionDate: string;
  payer: string;
  department: string;
  category: string;
  submittedAmount: number;
  status: 'Submitted' | 'Pending' | 'Paid' | 'Denied';
  denialCode: string | null;
  denialDescription: string | null;
  themeId: string | null;
}
