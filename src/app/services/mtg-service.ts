import { computed, effect, inject, Service, signal } from '@angular/core';
import { CardPage, Mtg, ScryfallCard, ScryfallList } from '../shared/models/mtg';
import { MTG_CONFIG } from '../shared/mtg-config';
import { httpResource } from '@angular/common/http';

//API endpoint /search has a fixed return size of 175
const API_PAGE_SIZE = 175;

@Service()
export class MtgService {
  private config = inject(MTG_CONFIG);
  pageIndex = signal(0);
  pageSize = signal(10);
  sortOrder = signal<'asc' | 'desc'>(this.loadSort());

  //Find the Scryfall page that holds the current UI page
  private apiPage = computed(
    () => Math.floor((this.pageIndex() * this.pageSize()) / API_PAGE_SIZE) +1
  );

  private cardsResource = httpResource<CardPage>(
    () => ({
      url: `${this.config.apiBaseUrl}/cards/search`,
      //?q=set:lrw&order=name
      params: { q: 'set:lrw', order: 'name', dir: this.sortOrder(), page: this.apiPage() },
    }),
    {
      //Default value before response gets parsed and mapped
      defaultValue: { cards: [] },
      parse: (raw) => {
        const list = raw as ScryfallList;
        return { cards: list.data.map(toMtg), total: list.total_cards ?? 0 };
      },
    }
  );
  //API friendly writable signal to replace the old one
  // private mtgCards = this.cardsResource.value;

  //The whole block of 175 cards now (or empty array if errors)
  private loadedCards = computed(() =>
  this.cardsResource.error() ? [] : this.cardsResource.value().cards
  );

  //Read-only version for components to consume
  //As of Assignment 10, mtgList is just the current page's cards
  mtgList = computed(() => {
    const start = (this.pageIndex() * this.pageSize()) % API_PAGE_SIZE;
    return this.loadedCards().slice(start, start + this.pageSize());
  });

  //Computed signal to track total length
  totalCards = computed(() =>
  this.cardsResource.error() ? 0 : (this.cardsResource.value().total ?? 0)
  );

  isLoading = this.cardsResource.isLoading;
  error = this.cardsResource.error;

  //Moving sorting into MtgService to sort the whole list, rather than just the current page
  constructor() {
    effect(() => {
      const order = this.sortOrder();
      try {
        localStorage.setItem('mtg.sort', order)
      } catch {
        //Full or blocked storage
      }
    });
  }

  setPage(index: number, size: number): void {
    this.pageIndex.set(index);
    this.pageSize.set(size);
  }

  toggleSort(): void {
    this.sortOrder.update((o) => o=== 'asc' ? 'desc' : 'asc');
    this.pageIndex.set(0); //Returns to first page when toggling sort
  }

  private loadSort(): 'asc' | 'desc' {
    try {
      return localStorage.getItem('mtg.sort') === 'desc' ? 'desc' : 'asc';
    } catch {
      return 'asc';
    }
  }

  //hasSecondary uses computed() to filter for cards with a secondary type
  hasSecondary = computed(() => this.mtgList().filter((c) => c.creatureType));

  //cardCount tracks the total number of cards in mtgList
  cardCount = computed(() => this.mtgList().length);

  //secondaryCount computes the number of cards with a second type based on above method output
  secondaryCount = computed(() => this.hasSecondary().length);

  //countLog prints a message containing total card count to the console
  countLog = effect(() => {console.log("There are now " + this.cardCount() + " cards in mtgList")});

  secondaryLog = effect(() => {
    console.log("There are " + this.secondaryCount() + " cards with secondary type in mtgList");
  });

  //addCard method to add a new item to the list using update()
  //Spread operator makes it possible to always add onto the end of the array
  //Modified in assignment 10 to fit new API call (same with remove, update and getById)
  addCard(c: Mtg): void {
    this.cardsResource.value.update((v) => ({...v, cards: [...v.cards, c]}));
  }

  //removeCard filters the current array by building a new one with every card whose id does not equal the one passed in.
  //The new array replaces the old one
  removeCard(id: string): void{
    this.cardsResource.value.update(
      (v) =>
        ({ ...v, cards: v.cards.filter(
          (c) => c.id !== id)}));
  }

  updateMtg(updated: Mtg): void {
    this.cardsResource.value.update((v) => ({
      ...v, cards: v.cards.map((c) =>
        (c.id === updated.id ? updated : c))
    }));
  }

  //Used by the form when editing
  getMtg(id: string): Mtg | undefined {
    return this.getById(id);
  }

  //Used to provide an id to new mtg objects
  //Updated to create a UUID string rather than a number
  nextId(): string {
    return crypto.randomUUID();
  }

  //Returns matching mtg object, searches by id
  getById(id: string) : Mtg | undefined {
    return this.loadedCards().find((c) => c.id === id);
  }
}
//Assign color letters returned from the API as keys paired with the full words
const COLOR_NAMES: Record<string, string> = {
  W: 'White', U: 'Blue', B: 'Black', R: 'Red', G: 'Green'
};

//Converts (maps) API model onto the original
//Returns Mtg object
function toMtg(card: ScryfallCard): Mtg {
  //Splits type_line field in two to match Mtg model properties
  const [cardType, creatureType] = card.type_line.split(' — ');
  const colors = card.colors ?? [];
  const keywords = card.keywords.toString();

  return {
    id: card.id,
    name: card.name,
    color: colors.length ? colors.map((c) => COLOR_NAMES[c]).join(' ') : 'Colorless',
    manaCost: (card.mana_cost ?? '').replace(/[{}]/g, ''),
    cardType,
    creatureType,
    releaseDate: card.released_at,
    keywords,
    rarity: card.rarity,
  }
}
