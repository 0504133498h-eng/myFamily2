import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { ContactsService } from '../contacts.service';

@Component({
  selector: 'app-contacts',
  imports: [RouterLink, AsyncPipe],
  template: `
    <main class="destination" dir="rtl">
      <a routerLink="/" class="back-link">← חזרה לדף הבית</a>
      <h1>אנשי קשר</h1>

      @if (contacts$ | async; as contacts) {
        <ul class="contacts-list">
          @for (contact of contacts; track contact.id) {
            <li>
              <a [routerLink]="['/contacts', contact.id]">
                <strong>{{ contact.firstName }} {{ contact.lastName }}</strong>
              </a>
              <span>{{ contact.email }}</span>
              <span>{{ contact.phone }}</span>
              <span [class.removed]="contact.status === 'הוסר'">{{ contact.status }}</span>
            </li>
          }
        </ul>
      }
    </main>
  `,
  styles: `
    .destination { max-width: 760px; margin: 0 auto; padding: 48px 24px; color: #28334f; }
    .back-link { color: #5368b4; text-decoration: none; }
    h1 { margin: 36px 0 10px; }
    .contacts-list { list-style: none; margin: 24px 0 0; padding: 0; }
    li { display: grid; grid-template-columns: minmax(140px, 1fr) 1.5fr 1fr auto; gap: 16px; align-items: center; padding: 14px 0; border-bottom: 1px solid #dde2ed; }
    li a { color: #28334f; text-decoration: none; }
    li a:hover { color: #5368b4; }
    li span { color: #68728a; }
    li span:last-child { color: #28715b; }
    li span.removed { color: #a13f3f; }
    @media (max-width: 600px) { li { grid-template-columns: 1fr; gap: 4px; } }
  `,
})
export class Contacts {
  private readonly contactsService = inject(ContactsService);
  protected readonly contacts$ = this.contactsService.getContacts();
}
