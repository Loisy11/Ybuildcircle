import { Component, inject } from '@angular/core';
import { Router, RouterLink, NavigationEnd } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs/operators';

@Component({
  selector: 'app-nav',
  imports: [RouterLink],
  templateUrl: './nav.html',
  styleUrl: './nav.scss',
})
export class NavComponent {
  private router = inject(Router);

  isResourcesPage = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      map((e: NavigationEnd) => e.url.includes('/resources')),
      startWith(this.router.url.includes('/resources')),
    ),
    { initialValue: false },
  );

  readonly whatsappUrl = 'https://chat.whatsapp.com/Djtyl4bb6zZBQGSqWdEbzn?mode=hqctcli';
}
