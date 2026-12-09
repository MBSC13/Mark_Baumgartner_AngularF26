import { Component, computed, inject, input, output } from '@angular/core';
import { MtgService } from '../../services/mtg-service';
import { Router, RouterLink } from '@angular/router';
import { DatePipe, LowerCasePipe, NgOptimizedImage, TitleCasePipe } from '@angular/common';
import { RarityStarsPipe } from '../../pipes/rarity-stars-pipe';
import { DaysPassedPipe } from '../../pipes/days-passed-pipe';
import { Confirm } from '../../directives/confirm';
import { SavedService } from '../../services/saved-service';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardActions, MatCardContent, MatCardHeader, MatCardSubtitle, MatCardTitle } from '@angular/material/card';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [
    NgOptimizedImage,
    RouterLink,
    DatePipe,
    TitleCasePipe,
    LowerCasePipe,
    RarityStarsPipe,
    DaysPassedPipe,
    Confirm,
    MatButton,
    MatCard,
    MatCardActions,
    MatCardContent,
    MatCardHeader,
    MatCardSubtitle,
    MatCardTitle,
  ],
  selector: 'app-mtg-detail',
  styleUrl: './mtg-detail.scss',
  templateUrl: './mtg-detail.html',
})
export class MtgDetail {
  protected mtgService = inject(MtgService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  id = input.required<string>();

  protected mtg = computed(() => this.mtgService.getById(this.id()));
  private opened = Date.now();
  private dateTime = new Date().toLocaleString();

  savedService = inject(SavedService);

  onRemove(id: string) {
    this.mtgService.removeCard(id);
    this.snackBar.open('Card Deleted', 'OK', { duration: 3000 });
    this.router.navigate(['/mtg']);
  }

  toggleSave(id: string) {
    this.savedService.toggle(id);
    const message = this.savedService.isSaved(id) ? 'Card Saved' : 'Card Unsaved';
    this.snackBar.open(message, 'OK', { duration: 3000 })
  }

  ngOnInit() {
    //Need optional chaining operator here. Throws an error without it because getById could return undefined
    console.log('[lifecycle] opened: ' + this.mtg()?.name + ' at ' + this.dateTime);
  }

  ngOnDestroy() {
    console.log(
      '[lifecycle] closed: ' +
        this.mtg()?.name +
        ' after ' +
        Math.floor((Date.now() - this.opened) / 1000) +
        ' seconds',
    );
  }
}
