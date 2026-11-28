export interface Scholarship { // interface Scholarship defines the shape of a scholarship object.
  id: string; // id: string means each scholarship has a text ID.
  title: string;
  provider: string;
  description: string;
  destinationCountry: string;
  degreeLevel: string;
  fundingType: string;
  eligibilityRequirements: string;
  applicationDeadline: string;
  officialApplicationUrl: string;
  lastVerifiedAt: string | null;  // lastVerifiedAt: string | null means the verification date can be a date string or empty (null).
  isPublished: boolean;  // isPublished: boolean means it can be published (true) or hidden (false).
  createdAt: string;
  updatedAt: string;
}
