import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { catchError, map, switchMap } from 'rxjs';
import { of } from 'rxjs';
import { ContactsService } from '../contacts.service';

@Component({
  selector: 'app-contact-detail',
  imports: [AsyncPipe, RouterLink],
  template: `
    <main class="destination" dir="rtl">
      <a routerLink="/contacts" class="back-link">← חזרה לרשימת אנשי הקשר</a>

      @if (contactResult$ | async; as result) {
        @if (result.contact) {
          <h1>{{ result.contact.firstName }} {{ result.contact.lastName }}</h1>
          <dl>
            <dt>מזהה</dt>
            <dd>{{ result.contact.id }}</dd>
            <dt>אימייל</dt>
            <dd>{{ result.contact.email }}</dd>
            <dt>טלפון</dt>
            <dd>{{ result.contact.phone }}</dd>
            <dt>סטטוס</dt>
            <dd [class.removed]="result.contact.status === 'הוסר'">{{ result.contact.status }}</dd>
          </dl>
        } @else {
          <h1>איש הקשר לא נמצא</h1>
          <p>לא קיים איש קשר עם המזהה {{ result.requestedId }}.</p>
        }
      }
    </main>
  `,
  styles: `
    .destination { max-width: 760px; margin: 0 auto; padding: 48px 24px; color: #28334f; }
    .back-link { color: #5368b4; text-decoration: none; }
    h1 { margin: 36px 0 24px; }
    dl { display: grid; grid-template-columns: 120px 1fr; gap: 12px 20px; }
    dt { font-weight: 700; }
    dd { margin: 0; color: #68728a; }
    dd.removed { color: #a13f3f; }
  `,
})
export class ContactDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly contactsService = inject(ContactsService);

  protected readonly contactResult$ = this.route.paramMap.pipe(
    map((params) => Number(params.get('id'))),
    switchMap((requestedId) =>
      this.contactsService.getContact(requestedId).pipe(
        map((contact) => ({ requestedId, contact })),
        catchError((error: HttpErrorResponse) =>
          error.status === 404
            ? of({ requestedId, contact: undefined })
            : of({ requestedId, contact: undefined }),
        ),
      ),
    ),
  );
}
