import { Component, inject, input, output } from '@angular/core';
import { Mtg } from '../../shared/models/mtg';
import { NgOptimizedImage } from '@angular/common';
import { MtgService } from '../../services/mtg-service';
import { RouterLink } from '@angular/router';
import { Highlight } from '../../directives/highlight';
import { Confirm } from '../../directives/confirm';
import { MatCardModule } from '@angular/material/card';
import { MatButton } from '@angular/material/button';

@Component({
  imports: [NgOptimizedImage, RouterLink, Confirm, MatCardModule, MatButton],
  selector: 'app-mtg-list-item',
  hostDirectives: [{ directive: Highlight, inputs: ['appHighlight: highlightColor'] }],
  styleUrl: './mtg-list-item.scss',
  templateUrl: './mtg-list-item.html',
})
export class MtgListItem {
  private mtgService = inject(MtgService);
  card = input.required<Mtg>();
  expanded = false;
  opened = output<Mtg>();
  //declares output event that carries a number, to hold id to pass along to removeCard
  removeId = output<string>();

  toggle(): void {
    this.expanded = !this.expanded;
    this.opened.emit(this.card());
  }
}
