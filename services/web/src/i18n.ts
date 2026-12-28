export type Language = 'en' | 'am';
export const labels = {
  en: { dashboard:'Dashboard', sales:'Sales', purchases:'Purchases', inventory:'Inventory', debts:'Debts', expenses:'Expenses', reports:'Reports', settings:'Settings', today:'Today', revenue:'Revenue', costs:'Costs', profit:'Profit', receivables:'Receivables', payables:'Payables', stock:'Stock', add:'Add record', save:'Save', noRecords:'No records yet', language:'Language', backup:'Backup & import', receipts:'Receipts' },
  am: { dashboard:'ዳሽቦርድ', sales:'ሽያጭ', purchases:'ግዢ', inventory:'እቃ ክምችት', debts:'ዕዳዎች', expenses:'ወጪዎች', reports:'ሪፖርቶች', settings:'ቅንብሮች', today:'ዛሬ', revenue:'ገቢ', costs:'ወጪ', profit:'ትርፍ', receivables:'የሚሰበሰብ', payables:'የሚከፈል', stock:'ክምችት', add:'መዝግብ', save:'አስቀምጥ', noRecords:'ምንም መዝገብ የለም', language:'ቋንቋ', backup:'ምትኬ እና ማስገባት', receipts:'ደረሰኞች' }
} as const;
