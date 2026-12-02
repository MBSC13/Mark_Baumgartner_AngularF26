import { effect, Service, signal } from '@angular/core';

@Service()
export class SavedService {
  //localStorage key
  private readonly key = 'mtg.saved';
  private _ids = signal<string[]>(this.load());
  readonly ids = this._ids.asReadonly();

  constructor() {
    effect(() => {
      const ids = this._ids();
      try {
        localStorage.setItem(this.key, JSON.stringify(ids));
      } catch {
        //Prevents full or blocked storage from breaking the app
      }
    });
  }

  //Toggle method adds id if it is missing, removes it if it's there
  toggle(id: string) {
    this._ids.update(ids => ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id]);
  }

  isSaved(id: string) {
    return this._ids().includes(id);
  }

  load(): string[] {
    try {
      const parsed = JSON.parse(localStorage.getItem(this.key) ?? '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
}
