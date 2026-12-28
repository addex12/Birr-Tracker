import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { money } from './db';

export async function shareProfitAndLoss(revenue: number, purchases: number, expenses: number) {
  const profit = revenue - purchases - expenses;
  const html = `<html><body><h1>Ethiopian Small Business Manager</h1><h2>Profit &amp; Loss</h2><p>Revenue: ${money(revenue)}</p><p>Purchases: ${money(purchases)}</p><p>Expenses: ${money(expenses)}</p><strong>Profit: ${money(profit)}</strong></body></html>`;
  const { uri } = await Print.printToFileAsync({ html });
  if (await Sharing.isAvailableAsync()) await Sharing.shareAsync(uri, { mimeType: 'application/pdf', dialogTitle: 'Share profit and loss report' });
}

export async function shareReceipt(total: number, reference: string) {
  const { uri } = await Print.printToFileAsync({ html: `<html><body><h1>Receipt</h1><p>Reference: ${reference}</p><h2>Total: ${money(total)}</h2></body></html>` });
  if (await Sharing.isAvailableAsync()) await Sharing.shareAsync(uri, { mimeType: 'application/pdf' });
}
