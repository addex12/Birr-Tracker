import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert, FlatList, KeyboardAvoidingView, Modal, Platform, SafeAreaView,
  ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View,
} from 'react-native';
import { createProduct, db, initializeDatabase, money, recordPurchase, recordSale, today } from './src/db';
import { exportBackup, previewRestore, restoreBackup, type RestorePreview } from './src/backup';
import { labels, Language } from './src/i18n';
import { shareProfitAndLoss, shareReceipt } from './src/reports';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';

type Tab = 'dashboard'|'sales'|'purchases'|'inventory'|'debts'|'expenses'|'reports'|'settings';
const tabs: Tab[] = ['dashboard','sales','purchases','inventory','debts','expenses','reports','settings'];
type Row = Record<string, string | number | null>;

export default function App() {
  const [tab, setTab] = useState<Tab>('dashboard');
  const [language, setLanguage] = useState<Language>('en');
  const [refreshKey, setRefreshKey] = useState(0);
  const [editor, setEditor] = useState<'product'|'sale'|'purchase'|'expense'|null>(null);
  const [backupText, setBackupText] = useState('');
  const t = labels[language];
  useEffect(() => {
    initializeDatabase();
    const saved = db.getFirstSync<{ language: Language }>('SELECT language FROM businesses WHERE id=1')?.language;
    if (saved === 'en' || saved === 'am') setLanguage(saved);
  }, []);
  const refresh = () => setRefreshKey(value => value + 1);
  const stats = useMemo(() => ({
    revenue: scalar('SELECT COALESCE(SUM(total),0) total FROM sales'),
    purchases: scalar('SELECT COALESCE(SUM(total),0) total FROM purchases'),
    expenses: scalar('SELECT COALESCE(SUM(amount),0) total FROM expenses'),
    cogs: scalar('SELECT COALESCE(SUM(quantity * cost_price),0) total FROM sale_lines'),
    stock: scalar('SELECT COALESCE(SUM(stock),0) total FROM products'),
    receivables: scalar('SELECT COALESCE(SUM(total-paid),0) total FROM sales'),
    payables: scalar('SELECT COALESCE(SUM(total-paid),0) total FROM purchases'),
  }), [refreshKey]);
  const title = t[tab];
  const openEditor = (kind: typeof editor) => setEditor(kind);
  const saveLanguage = () => {
    const next = language === 'en' ? 'am' : 'en';
    setLanguage(next);
    db.runSync('UPDATE businesses SET language=?,updated_at=? WHERE id=1', [next, new Date().toISOString()]);
  };
  return <SafeAreaView style={styles.safe}>
    <View style={styles.header}><Text style={styles.brand}>Birr Manager</Text><Text style={styles.title}>{title}</Text></View>
    <ScrollView contentContainerStyle={styles.content}>
      {tab === 'dashboard' && <Dashboard stats={stats} t={t} />}
      {tab === 'reports' && <Report stats={stats} />}
      {tab === 'settings' && <Settings language={language} onLanguage={saveLanguage} backupText={backupText} setBackupText={setBackupText} refresh={refresh} />}
      {tab === 'inventory' && <Inventory openEditor={() => openEditor('product')} refreshKey={refreshKey} />}
      {tab === 'sales' && <Transactions kind="sale" openEditor={() => openEditor('sale')} refreshKey={refreshKey} />}
      {tab === 'purchases' && <Transactions kind="purchase" openEditor={() => openEditor('purchase')} refreshKey={refreshKey} />}
      {tab === 'expenses' && <Expenses openEditor={() => openEditor('expense')} refreshKey={refreshKey} />}
      {tab === 'debts' && <Debts refreshKey={refreshKey} />}
    </ScrollView>
    <View style={styles.nav}>{tabs.map(item => <TouchableOpacity key={item} onPress={() => setTab(item)} style={styles.navItem}>
      <Text style={[styles.navText, tab === item && styles.active]}>{t[item]}</Text>
    </TouchableOpacity>)}</View>
    <Editor kind={editor} close={() => setEditor(null)} done={refresh} />
  </SafeAreaView>;
}

function scalar(sql: string) { return db.getFirstSync<{ total: number }>(sql)?.total ?? 0; }
function Dashboard({ stats, t }: { stats: Record<string, number>; t: (typeof labels)[Language] }) {
  const profit = stats.revenue - stats.cogs - stats.expenses;
  return <><Text style={styles.greeting}>{t.today} · {today()}</Text><View style={styles.grid}>
    <Card label={t.revenue} value={money(stats.revenue)} color="#0f766e" /><Card label={t.costs} value={money(stats.cogs)} color="#b45309" />
    <Card label={t.profit} value={money(profit)} color="#1d4ed8" /><Card label={t.stock} value={String(stats.stock)} color="#7c3aed" />
  </View><Text style={styles.section}>{t.receivables} · {money(stats.receivables)}</Text>
  <Text style={styles.section}>{t.payables} · {money(stats.payables)}</Text></>;
}
function Inventory({ openEditor, refreshKey }: { openEditor: () => void; refreshKey: number }) {
  const rows = db.getAllSync<Row>('SELECT * FROM products ORDER BY name');
  return <List title="Products / ምርቶች" action="＋ Add product" onAction={openEditor} rows={rows}
    empty="No products yet" render={row => <><Text style={styles.rowTitle}>{row.name}</Text><Text style={styles.rowMeta}>Stock {row.stock} · Sale {money(Number(row.sale_price))} · Buy {money(Number(row.purchase_price))}</Text></>} />;
}
function Transactions({ kind, openEditor, refreshKey }: { kind: 'sale'|'purchase'; openEditor: () => void; refreshKey: number }) {
  const table = kind === 'sale' ? 'sales' : 'purchases';
  const rows = db.getAllSync<Row>(`SELECT * FROM ${table} ORDER BY date DESC,id DESC`);
  return <List title={kind === 'sale' ? 'Sales / ሽያጭ' : 'Purchases / ግዢ'} action={`＋ Record ${kind}`} onAction={openEditor} rows={rows}
    empty="No transactions yet" render={row => <><Text style={styles.rowTitle}>{money(Number(row.total))}</Text><Text style={styles.rowMeta}>{row.date} · Paid {money(Number(row.paid))} · Balance {money(Number(row.total) - Number(row.paid))}</Text></>} />;
}
function Expenses({ openEditor }: { openEditor: () => void; refreshKey: number }) {
  const rows = db.getAllSync<Row>('SELECT * FROM expenses ORDER BY date DESC,id DESC');
  return <List title="Expenses / ወጪዎች" action="＋ Add expense" onAction={openEditor} rows={rows} empty="No expenses yet"
    render={row => <><Text style={styles.rowTitle}>{row.category} · {money(Number(row.amount))}</Text><Text style={styles.rowMeta}>{row.date}{row.note ? ` · ${row.note}` : ''}</Text></>} />;
}
function Debts({ refreshKey }: { refreshKey: number }) {
  const customers = db.getAllSync<Row>('SELECT c.*, COALESCE(SUM(s.total-s.paid),0) balance FROM customers c LEFT JOIN sales s ON s.customer_id=c.id GROUP BY c.id ORDER BY c.name');
  const suppliers = db.getAllSync<Row>('SELECT s.*, COALESCE(SUM(p.total-p.paid),0) balance FROM suppliers s LEFT JOIN purchases p ON p.supplier_id=s.id GROUP BY s.id ORDER BY s.name');
  return <><Text style={styles.section}>Customer balances / የደንበኛ ዕዳ</Text>{customers.length ? customers.map(row => <RowView key={`c${row.id}`}><Text style={styles.rowTitle}>{row.name}</Text><Text style={styles.rowMeta}>{money(Number(row.balance))}</Text></RowView>) : <Text style={styles.hint}>No customers yet</Text>}
    <Text style={styles.section}>Supplier balances / የአቅራቢ ዕዳ</Text>{suppliers.length ? suppliers.map(row => <RowView key={`s${row.id}`}><Text style={styles.rowTitle}>{row.name}</Text><Text style={styles.rowMeta}>{money(Number(row.balance))}</Text></RowView>) : <Text style={styles.hint}>No suppliers yet</Text>}</>;
}
function List({ title, action, onAction, rows, empty, render }: { title: string; action: string; onAction: () => void; rows: Row[]; empty: string; render: (row: Row) => React.ReactNode }) {
  return <><View style={styles.listHeader}><Text style={styles.section}>{title}</Text><TouchableOpacity onPress={onAction} style={styles.smallButton}><Text style={styles.smallButtonText}>{action}</Text></TouchableOpacity></View>
    {rows.length ? rows.map((row, i) => <RowView key={String(row.id ?? i)}>{render(row)}</RowView>) : <Text style={styles.hint}>{empty}</Text>}</>;
}
function RowView({ children }: { children: React.ReactNode }) { return <View style={styles.row}>{children}</View>; }
function Card({ label, value, color }: { label: string; value: string; color: string }) { return <View style={[styles.card, { borderTopColor: color }]}><Text style={styles.cardLabel}>{label}</Text><Text style={[styles.cardValue, { color }]}>{value}</Text></View>; }
function Report({ stats }: { stats: Record<string, number> }) { return <><Text style={styles.section}>Profit & loss / የትርፍ እና ኪሳራ ሪፖርት</Text><Card label="Revenue" value={money(stats.revenue)} color="#0f766e" /><Card label="Cost of goods sold" value={money(stats.cogs)} color="#b45309" /><Card label="Expenses" value={money(stats.expenses)} color="#be123c" /><TouchableOpacity style={styles.primary} onPress={() => shareProfitAndLoss(stats.revenue, stats.cogs, stats.expenses)}><Text style={styles.primaryText}>Export PDF report</Text></TouchableOpacity><TouchableOpacity style={styles.secondary} onPress={() => shareReceipt(stats.revenue, 'dashboard')}><Text>Share receipt PDF</Text></TouchableOpacity></>; }

function Settings({ language, onLanguage, backupText, setBackupText, refresh }: { language: Language; onLanguage: () => void; backupText: string; setBackupText: (value: string) => void; refresh: () => void }) {
  const [preview, setPreview] = useState<RestorePreview | null>(null);
  const inspect = () => { try { setPreview(previewRestore(JSON.parse(backupText))); } catch { Alert.alert('Invalid JSON', 'Paste a valid Birr Tracker backup first.'); } };
  const restore = () => { if (!preview?.valid) return; Alert.alert('Replace local data?', 'This permanently replaces current records.', [{ text: 'Cancel' }, { text: 'Restore', style: 'destructive', onPress: () => { try { restoreBackup(JSON.parse(backupText)); setBackupText(''); setPreview(null); refresh(); Alert.alert('Restored', 'Backup restored safely.'); } catch (error) { Alert.alert('Restore failed', String(error)); } } }]); };
  return <><Text style={styles.section}>Business settings / የንግድ ቅንብሮች</Text><Text style={styles.hint}>Currency: Ethiopian Birr (ETB)</Text><TouchableOpacity style={styles.secondary} onPress={onLanguage}><Text>{language === 'en' ? 'አማርኛ' : 'English'}</Text></TouchableOpacity>
    <Text style={styles.section}>Backup and restore / ምትኬ</Text><TouchableOpacity style={styles.secondary} onPress={async () => {
      try {
        const uri = `${FileSystem.cacheDirectory}business-manager-${Date.now()}.json`;
        await FileSystem.writeAsStringAsync(uri, exportBackup());
        if (await Sharing.isAvailableAsync()) await Sharing.shareAsync(uri, { mimeType: 'application/json', dialogTitle: 'Export backup JSON' });
        else Alert.alert('Backup ready', 'Sharing is not available on this device.');
      } catch (error) { Alert.alert('Export failed', String(error)); }
    }}><Text>Export backup JSON</Text></TouchableOpacity>
    <TextInput style={styles.input} multiline value={backupText} onChangeText={setBackupText} placeholder="Paste backup JSON to preview and restore" />
    <TouchableOpacity style={styles.secondary} onPress={inspect}><Text>Preview restore</Text></TouchableOpacity>{preview && <View style={styles.preview}><Text>{preview.valid ? `Valid · ${preview.total} records` : preview.errors.join('\n')}</Text>{preview.valid && <TouchableOpacity style={styles.primary} onPress={restore}><Text style={styles.primaryText}>Replace local data</Text></TouchableOpacity>}</View>}</>;
}

function Editor({ kind, close, done }: { kind: 'product'|'sale'|'purchase'|'expense'|null; close: () => void; done: () => void }) {
  const [name, setName] = useState(''); const [quantity, setQuantity] = useState('1'); const [price, setPrice] = useState('0'); const [purchasePrice, setPurchasePrice] = useState('0'); const [paid, setPaid] = useState('0'); const [category, setCategory] = useState('General');
  useEffect(() => { if (kind) { setName(''); setQuantity('1'); setPrice('0'); setPurchasePrice('0'); setPaid('0'); setCategory('General'); } }, [kind]);
  const save = () => {
    try {
      const q = Number(quantity), p = Number(price), paidValue = Number(paid);
      if (kind === 'product') { if (!name.trim()) throw new Error('Product name is required'); createProduct(name.trim(), p, Number(purchasePrice)); }
      else if (kind === 'expense') db.runSync('INSERT INTO expenses(date,category,amount,created_at,updated_at) VALUES (?,?,?,?,?)', [today(), category.trim() || 'General', p, new Date().toISOString(), new Date().toISOString()]);
      else {
        const product = db.getFirstSync<{ id: number; sale_price: number; purchase_price: number }>('SELECT id,sale_price,purchase_price FROM products ORDER BY id LIMIT 1');
        if (!product) throw new Error('Add a product first');
        if (!(q > 0) || p < 0 || paidValue < 0) throw new Error('Enter valid amounts');
        if (kind === 'sale') recordSale(product.id, q, p || product.sale_price, paidValue); else recordPurchase(product.id, q, p || product.purchase_price, paidValue);
      }
      close(); done();
    } catch (error) { Alert.alert('Could not save', String(error)); }
  };
  return <Modal visible={kind !== null} transparent animationType="slide" onRequestClose={close}><KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.modal}><View style={styles.sheet}><Text style={styles.section}>{kind === 'product' ? 'Product editor' : kind === 'expense' ? 'Expense editor' : `${kind} editor`}</Text>
    {kind === 'product' && <Field label="Name" value={name} onChangeText={setName} />}
    {kind === 'expense' && <><Field label="Category" value={category} onChangeText={setCategory} /><Field label="Amount" value={price} onChangeText={setPrice} numeric /></>}
    {(kind === 'sale' || kind === 'purchase') && <><Text style={styles.hint}>Uses the first product in inventory. Edit products before recording transactions.</Text><Field label="Quantity" value={quantity} onChangeText={setQuantity} numeric /><Field label="Unit price" value={price} onChangeText={setPrice} numeric /><Field label="Paid" value={paid} onChangeText={setPaid} numeric /></>}
    {kind === 'product' && <><Field label="Sale price" value={price} onChangeText={setPrice} numeric /><Field label="Purchase price" value={purchasePrice} onChangeText={setPurchasePrice} numeric /></>}<TouchableOpacity style={styles.primary} onPress={save}><Text style={styles.primaryText}>Save</Text></TouchableOpacity><TouchableOpacity style={styles.secondary} onPress={close}><Text>Cancel</Text></TouchableOpacity></View></KeyboardAvoidingView></Modal>;
}
function Field({ label, value, onChangeText, numeric }: { label: string; value: string; onChangeText: (value: string) => void; numeric?: boolean }) { return <View><Text style={styles.fieldLabel}>{label}</Text><TextInput style={styles.input} value={value} onChangeText={onChangeText} keyboardType={numeric ? 'decimal-pad' : 'default'} /></View>; }

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:'#f8fafc'}, header:{padding:22,paddingBottom:12}, brand:{fontSize:14,color:'#64748b',fontWeight:'700'}, title:{fontSize:28,fontWeight:'800',color:'#0f172a',marginTop:4}, content:{padding:20,paddingBottom:100}, greeting:{color:'#64748b',marginBottom:14}, grid:{flexDirection:'row',flexWrap:'wrap',gap:12}, card:{backgroundColor:'#fff',borderRadius:16,borderTopWidth:4,padding:16,marginBottom:12,width:'48%',minHeight:96,shadowColor:'#0f172a',shadowOpacity:.06,shadowRadius:8}, cardLabel:{color:'#64748b',fontSize:13}, cardValue:{fontSize:18,fontWeight:'800',marginTop:10}, section:{fontSize:18,fontWeight:'700',color:'#1e293b',marginTop:22,marginBottom:12}, primary:{backgroundColor:'#0f766e',borderRadius:12,padding:16,alignItems:'center',marginTop:12}, primaryText:{color:'#fff',fontWeight:'700'}, secondary:{backgroundColor:'#fff',borderRadius:12,padding:16,marginBottom:10}, hint:{color:'#64748b',marginTop:12}, nav:{position:'absolute',bottom:0,left:0,right:0,backgroundColor:'#fff',borderTopWidth:1,borderTopColor:'#e2e8f0',flexDirection:'row',paddingVertical:8}, navItem:{flex:1,alignItems:'center'}, navText:{fontSize:10,color:'#64748b',textAlign:'center'}, active:{color:'#0f766e',fontWeight:'800'}, listHeader:{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}, smallButton:{backgroundColor:'#0f766e',padding:10,borderRadius:8}, smallButtonText:{color:'#fff',fontSize:12,fontWeight:'700'}, row:{backgroundColor:'#fff',borderRadius:12,padding:14,marginBottom:8}, rowTitle:{fontWeight:'700',color:'#1e293b'}, rowMeta:{color:'#64748b',marginTop:4}, input:{backgroundColor:'#fff',borderWidth:1,borderColor:'#cbd5e1',borderRadius:10,padding:12,marginVertical:6,minHeight:44}, fieldLabel:{color:'#475569',fontWeight:'600',marginTop:8}, preview:{backgroundColor:'#ecfdf5',padding:12,borderRadius:10}, modal:{flex:1,justifyContent:'flex-end',backgroundColor:'rgba(15,23,42,.35)'}, sheet:{backgroundColor:'#f8fafc',padding:20,borderTopLeftRadius:20,borderTopRightRadius:20},
});
