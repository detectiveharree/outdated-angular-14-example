// Shared component — consumed by downstream teams
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-account-card',
  templateUrl: './account-card.component.html',
  styleUrls: ['./account-card.component.scss']
})
export class AccountCardComponent {
  @Input() balance: number = 0;
  @Input() accountNumber: string = '';
}
