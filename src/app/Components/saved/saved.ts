import { Component, computed, inject } from '@angular/core';
import { SavedService } from '../../services/saved-service';
import { MtgService } from '../../services/mtg-service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-saved',
  styleUrl: './saved.scss',
  templateUrl: './saved.html',
})
export class Saved {
  private savedService = inject(SavedService);
  private mtgService = inject(MtgService);

  //Computed signal to map and filter saved ids
  savedCards = computed(() => {
    return this.savedService
      .ids()
      .map((id) => this.mtgService.mtgList().find((c) => c.id === id))
      .filter((c) => c !== undefined);
  });
}
