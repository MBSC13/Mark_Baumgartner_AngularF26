import { Component, computed, effect, inject, output, signal } from '@angular/core';
import { Mtg } from '../../shared/models/mtg';
import { MtgListItem } from '../mtg-list-item/mtg-list-item';
import { MtgService } from '../../services/mtg-service';
import { MTG_CONFIG } from '../../shared/mtg-config';

@Component({
  imports: [MtgListItem],
  selector: 'app-mtg-list',
  styleUrl: './mtg-list.scss',
  templateUrl: './mtg-list.html',
})
export class MtgList {
  //Inject MtgService
  private mtgService = inject(MtgService);
  protected secondaryCount = this.mtgService.secondaryCount;
  private config = inject(MTG_CONFIG);
  readonly apiBaseUrl = this.config.apiBaseUrl;

  //Point template towards read-only mtgList
  mtgList = this.mtgService.mtgList;
  isLoading = this.mtgService.isLoading;
  error = this.mtgService.error;

  //Sorting preference stuff
  private sortKey = 'mtg.sort';
  sortOrder = signal<'asc' | 'desc'>(this.loadSort());
  sorted = computed(() => {
    const cards = [...this.mtgList()];
    cards.sort((a, b) => a.name.localeCompare(b.name));
    if (this.sortOrder() === 'desc') {
      cards.reverse();
    }
    return cards;
  });

  constructor() {
    effect(() => {
      const order = this.sortOrder();
      try {
        localStorage.setItem(this.sortKey, order);
      } catch {
        //Full or blocked storage
      }
    });
  }

  toggleSort() {
    this.sortOrder.update(o => (o === 'asc' ? 'desc' : 'asc'));
  }

  private loadSort(): 'asc' | 'desc' {
    try {
      return localStorage.getItem(this.sortKey) === 'desc' ? 'desc' : 'asc';
    } catch {
      return 'asc';
    }
  }

  onCardOpened(card: Mtg) {
    console.log(card.name + ' was clicked');
  }

  //Takes in the output from removeId.emit and passes id up to service to run
  onRemove(id: string) {
    this.mtgService.removeCard(id);
  }
}
