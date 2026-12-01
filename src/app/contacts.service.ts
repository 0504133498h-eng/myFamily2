import { Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { ContactsData } from './contacts-data';
import { Contact } from './interfice/contact';

@Injectable({ providedIn: 'root' })
export class ContactsService {
  getContacts(): Observable<readonly Contact[]> {
    return of(ContactsData.contacts);
  }

  getContact(id: number): Observable<Contact> {
    const contact = ContactsData.contacts.find((item) => item.id === id);

    if (!contact) {
      return throwError(() => new HttpErrorResponse({
        status: 404,
        statusText: 'Not Found',
        url: `/contacts/${id}`,
      }));
    }

    return of(contact);
  }
}
