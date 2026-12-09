import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Mtg } from './shared/models/mtg';
import { AuthGuard } from './services/auth.guard';
import { LoadingService } from './services/loading-service';
import { ErrorService } from './services/error-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map } from 'rxjs';
import { MatSidenavContainer, MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatToolbar } from '@angular/material/toolbar';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatSidenavModule,
    MatListModule,
    MatToolbar,
    MatIconButton,
    MatIcon,
    MatButton,
  ],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected authGuard = inject(AuthGuard);
  protected loading = inject(LoadingService);
  protected errors = inject(ErrorService);
  private breakpoints = inject(BreakpointObserver);

  protected isHandset = toSignal(
    this.breakpoints.observe(Breakpoints.Handset).pipe(map((r) => r.matches)),
    { initialValue: false },
  );

  protected links = [
    { path: '/mtg', label: 'Card List' },
    { path: '/add', label: 'Add a Card' },
    { path: '/saved', label: 'Saved Cards' },
  ];
}
