import { Component, OnInit } from '@angular/core';

export interface Transaction {
  date: string;
  description: string;
  amount: number;
  status: 'Completed' | 'Pending' | 'Failed';
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  balance = 12_485.72;
  accountNumber = '4400123456789';

  displayedColumns: string[] = ['date', 'description', 'amount', 'status'];

  transactions: Transaction[] = [
    { date: '2026-04-21', description: 'Direct Deposit — Payroll', amount: 3200.00, status: 'Completed' },
    { date: '2026-04-20', description: 'Amazon Prime', amount: -14.99, status: 'Completed' },
    { date: '2026-04-19', description: 'Whole Foods Market', amount: -87.34, status: 'Completed' },
    { date: '2026-04-18', description: 'Netflix Subscription', amount: -15.49, status: 'Completed' },
    { date: '2026-04-17', description: 'Shell Gas Station', amount: -52.10, status: 'Completed' },
    { date: '2026-04-16', description: 'Venmo Transfer — J. Smith', amount: -250.00, status: 'Completed' },
    { date: '2026-04-15', description: 'Interest Credit', amount: 1.22, status: 'Completed' },
    { date: '2026-04-14', description: 'Spotify Premium', amount: -10.99, status: 'Pending' },
    { date: '2026-04-13', description: 'Refund — Target', amount: 32.00, status: 'Completed' },
    { date: '2026-04-12', description: 'Electric Bill — Con Edison', amount: -118.45, status: 'Failed' },
  ];

  ngOnInit(): void {}
}
