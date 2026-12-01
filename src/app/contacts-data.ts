import { Contact } from './interfice/contact';

export class ContactsData {
  static readonly contacts: readonly Contact[] = [
    {
      id: 1,
      firstName: 'דנה',
      lastName: 'כהן',
      email: 'dana.cohen@example.com',
      phone: '050-1112233',
      status: 'פעיל',
    },
    {
      id: 2,
      firstName: 'אורי',
      lastName: 'לוי',
      email: 'uri.levi@example.com',
      phone: '052-2223344',
      status: 'פעיל',
    },
    {
      id: 3,
      firstName: 'מיה',
      lastName: 'ברק',
      email: 'maya.barak@example.com',
      phone: '053-3334455',
      status: 'הוסר',
    },
    {
      id: 4,
      firstName: 'יואב',
      lastName: 'מזרחי',
      email: 'yoav.mizrahi@example.com',
      phone: '054-4445566',
      status: 'פעיל',
    },
  ];
}
