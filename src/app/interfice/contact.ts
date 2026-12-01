export type ContactStatus = 'פעיל' | 'הוסר';

export interface Contact {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  status: ContactStatus;
}
