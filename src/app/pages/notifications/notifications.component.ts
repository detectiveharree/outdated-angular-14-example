import { Component } from '@angular/core';

export interface Notification {
  id: number;
  type: 'fraud' | 'confirmation' | 'info';
  title: string;
  message: string;
  dismissed: boolean;
}

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.scss']
})
export class NotificationsComponent {
  notifications: Notification[] = [
    {
      id: 1,
      type: 'fraud',
      title: 'Fraud Alert',
      message: 'Unusual activity detected on your account ending in 6789. A charge of $342.00 from an unrecognized merchant was attempted. If this was not you, please contact us immediately.',
      dismissed: false
    },
    {
      id: 2,
      type: 'fraud',
      title: 'Security Notice',
      message: 'Your account password was recently changed. If you did not authorize this change, please call 1-800-432-1000 immediately.',
      dismissed: false
    },
    {
      id: 3,
      type: 'confirmation',
      title: 'Transfer Confirmed',
      message: 'Your transfer of $250.00 to J. Smith (Venmo) on Apr 16, 2026 has been completed successfully.',
      dismissed: false
    },
    {
      id: 4,
      type: 'confirmation',
      title: 'Direct Deposit Received',
      message: 'A direct deposit of $3,200.00 from ACME Corp Payroll was credited to your account on Apr 21, 2026.',
      dismissed: false
    },
    {
      id: 5,
      type: 'info',
      title: 'Statement Available',
      message: 'Your March 2026 account statement is now available. Log in to view or download your statement.',
      dismissed: false
    }
  ];

  get activeNotifications(): Notification[] {
    return this.notifications.filter(n => !n.dismissed);
  }

  dismiss(id: number): void {
    const notification = this.notifications.find(n => n.id === id);
    if (notification) {
      notification.dismissed = true;
    }
  }

  dismissAll(): void {
    this.notifications.forEach(n => n.dismissed = true);
  }
}
