import { afterNextRender, Component, computed, effect, ElementRef, inject, input, viewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MtgService } from '../../services/mtg-service';
import { Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { manaCostValidator } from '../../validators/mana-cost.validator';
import { colorValidator } from '../../validators/color.validator';
import { MatInput } from '@angular/material/input';
import { CardType } from '../../shared/models/mtg';
import { MatOption, MatSelect } from '@angular/material/select';
import { TitleCasePipe } from '@angular/common';
import { MatButton } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInput,
    MatSelect,
    MatOption,
    TitleCasePipe,
    MatButton,
    RouterLink,
  ],
  selector: 'app-mtg-form',
  styleUrl: './mtg-form.scss',
  templateUrl: './mtg-form.html',
})
export class MtgForm {
  private fb = inject(FormBuilder);
  private service = inject(MtgService);
  private router = inject(Router);
  protected focusField = viewChild.required<ElementRef<HTMLInputElement>>('firstField');
  private snackBar = inject(MatSnackBar);

  id = input<string>();

  protected types: CardType[] = [
    'creature',
    'artifact',
    'enchantment',
    'instant',
    'sorcery',
    'planeswalker',
    'battle',
    'land',
  ];

  protected isEditMode = computed(() => this.id() !== undefined);

  protected mtgForm = this.fb.nonNullable.group(
    {
      name: ['', [Validators.required, Validators.minLength(2)]],
      color: ['', Validators.required],
      manaCost: ['' as string | number, [Validators.required, manaCostValidator]],
      cardType: ['', Validators.required],
      creatureType: [''],
      releaseDate: [''],
      keywords: [''],
      rarity: [''],
    },
    { validators: colorValidator }, //This is where you attach the Validator for the whole FormGroup
  );

  constructor() {
    //ngOnInit runs before the template is rendered, before the input exists
    //while afterNextRender runs after it does
    afterNextRender(() => {
      this.focusField().nativeElement.focus();
    });

    effect(() => {
      const id = this.id();
      if (id === undefined) {
        return;
      }
      const mtg = this.service.getMtg(id);
      if (mtg) {
        this.mtgForm.patchValue(mtg);
      }
    });
  }

  public onSubmit() {
    if (this.mtgForm.invalid) return;

    const value = this.mtgForm.getRawValue();
    const id = this.id() ?? this.service.nextId();

    if (this.isEditMode()) {
      this.service.updateMtg({ id, ...value });
    } else {
      this.service.addCard({ id, ...value });
    }
    this.snackBar.open(this.isEditMode() ? 'Card Updated' : 'Car Added', 'OK', { duration: 3000 });
    this.mtgForm.reset({ cardType: '' });
    this.router.navigate(['/mtg', id]);
  }
}
