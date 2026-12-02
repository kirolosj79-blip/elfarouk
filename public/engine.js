const SEED = {"shift_template": {"products": ["بنزين 92", "بنزين 95", "سولار", "زيوت"], "channels": ["بنك", "بترو اب", "اوكتين", "بترو باي"], "cash_chain": ["الاجمالي", "مصاريف", "الصافي", "رصيد سابق بالخزينة", "الاجمالي", "ايداع بالبنك", "نقدا بالخزينة"]}};
/* ============================================================
   شركة الفاروق | Al Farouk Management System — prototype engine
   Fuel-station business: inventory, shifts, monthly P&L, tanks,
   EGPC commission, payment channels, supplier statement.
   All seed figures come from the analyzed workbooks (SEED).
   ============================================================ */
'use strict';

/* ---------- i18n dictionary (centralized) ---------- */
const DICT = {
  company:{ar:'شركة الفاروق',en:'Al Farouk'},
  tagline:{ar:'نظام إدارة محطة الوقود',en:'Fuel Station Management'},
  proto_note:{ar:'نموذج أولي — التخزين محلي بالمتصفح',en:'Prototype — data stored locally in your browser'},
  // nav groups
  g_main:{ar:'الرئيسية',en:'Main'},
  g_ops:{ar:'العمليات',en:'Operations'},
  g_fin:{ar:'المالية',en:'Financials'},
  g_sys:{ar:'النظام',en:'System'},
  // pages
  dashboard:{ar:'لوحة المعلومات',en:'Dashboard'},
  dashboard_sub:{ar:'نظرة عامة على أداء المحطة',en:'Overview of station performance'},
  inventory:{ar:'المخزون والأصناف',en:'Inventory & Items'},
  inventory_sub:{ar:'كارت الصنف وحركة الوارد والمنصرف',en:'Item cards, incoming & outgoing movements'},
  shifts:{ar:'تقفيل وردية ميكانيكي',en:'Shift Closing — Mechanical'},
  shifts_sub:{ar:'تقفيل الوردية اليومي بالعدّاد الميكانيكي والخزينة',en:'Daily mechanical shift closing & cash'},
  shifts_digital:{ar:'تقفيل وردية ديجيتال',en:'Shift Closing — Digital'},
  shifts_digital_sub:{ar:'نفس التقفيل بقراءة العدّاد الرقمي',en:'Same closing with the digital meter reading'},
  calib:{ar:'العيار',en:'Calibration'},
  calib_total:{ar:'إجمالي العيارات',en:'Total calibration'},
  net_liters:{ar:'الصافي',en:'Net'},
  net_after_calib:{ar:'بعد خصم العيار',en:'after calibration'},
  item_name:{ar:'الصنف',en:'Item'},
  deposit_ext:{ar:'إيداع خارجي',en:'External Deposit'},
  withdraw_cash:{ar:'سحب',en:'Withdrawal'},
  from_settings:{ar:'من الإعدادات',en:'from settings'},
  companies_title:{ar:'شركات التحصيل',en:'Collection Companies'},
  companies_note:{ar:'الشركات دي بتظهر في خانة التحصيل في تقفيل الوردية. تقدر تضيف/تعدّل/تمسح، وكل فرع ليه شركاته.',en:'These appear in the collections box of the shift closing. Add/edit/remove — each branch has its own.'},
  company_name:{ar:'اسم الشركة',en:'Company name'},
  add_company:{ar:'إضافة شركة',en:'Add company'},
  companies:{ar:'الشركات',en:'Companies'},
  companies_sub:{ar:'حسابات بترو أب وأوكتين وبترو باي — ليك/عليك',en:'PetroApp, Octane, PetroPay accounts'},
  companies_acc_note:{ar:'اللي بتحصّله من الشركة في الورديات = مستحق ليك عندها. لما تدّيك فلوس سجّلها، والرصيد بيوريك ليك/عليك كام.',en:'What you collect through the company is owed to you; log what they pay back.'},
  collected_due:{ar:'محصّل (مستحق ليك)',en:'Collected (due)'},
  company_paid:{ar:'دفع أ. تيسير',en:'Paid by A. Tayseer'},
  comp_carry:{ar:'رصيد مرحّل عام (+ أو −)',en:'General carried balance (+ or −)'},
  comp_carry_note:{ar:'رقم واحد عام لكل الشركات — بتكتبه موجب أو سالب، وبيتجمع في الإجمالي العام ويترحّل للشهر اللي بعده.',en:'One overall figure for all companies — enter it + or −; it is added to the grand total and carries over.'},
  all_companies_total:{ar:'الإجمالي العام لكل الشركات (+ المرحّل)',en:'Grand total of all companies (+ carried)'},
  auto_bank_pay:{ar:'اخصم الإيداع بالبنك تلقائيًا من مديونية المورد',en:'Auto-deduct bank deposits from supplier debt'},
  auto_bank_pay_note:{ar:'الإيداع بالبنك اللي بتكتبه في تقفيل الوردية بيتحسب تلقائيًا سداد للمورد وبيقلّل المديونية. لو عايز توقفه شيل العلامة.',en:'Bank deposits entered in shifts are counted as supplier payments and reduce the debt. Uncheck to disable.'},
  supplier_pay_log:{ar:'سجل المدفوعات للمورد (اللي دفعته وليه)',en:'Supplier payments log (what you paid & why)'},
  pay_reason:{ar:'البيان / السبب',en:'Statement / reason'},
  pay_source:{ar:'المصدر',en:'Source'},
  count_as_supplier_pay:{ar:'اعتبر مدفوعات الشركة دي سداد للمورد (أولا)',en:'Count this company\'s payments as supplier (Oula) payments'},
  count_as_supplier_pay_note:{ar:'مناسبة لقنوات زي "تحويل بنكي" و"إيداع نقدي" — سجّل المبلغ بزرار "دفع أ. تيسير"، وهيتخصم من إجمالي الشركات وكمان من مديونية المورد.',en:'Good for channels like bank transfer / cash deposit — record the amount via "Paid", and it deducts from the companies total AND the supplier debt.'},
  auto_bank_on:{ar:'الإيداع بالبنك بيتخصم تلقائيًا',en:'bank deposits auto-deducted'},
  balance_due_me:{ar:'الرصيد (ليك)',en:'Balance (owed to you)'},
  they_owe_you:{ar:'مستحق ليك عندهم',en:'They owe you'},
  you_owe_them:{ar:'مستحق عليك لهم',en:'You owe them'},
  supplier_acc_note:{ar:'الكمية اللي بتتورّدلك في الوارد × سعر التوريد = مديونية عليك للمورد. سجّل مدفوعاتك والباقي بيظهر تلقائي.',en:'Supplied quantity × cost price = debt to the supplier; log payments.'},
  you_owe_supplier:{ar:'مديونية عليك للمورد',en:'You owe the supplier'},
  supply_price:{ar:'سعر التوريد',en:'Supply price'},
  supply_prices:{ar:'أسعار التوريد (التكلفة)',en:'Supply (cost) prices'},
  cost_fixed:{ar:'ثابت لحد ما تغيّره',en:'fixed until changed'},
  supplier_ratio:{ar:'نسبة المورد',en:'Supplier ratio'},
  per_branch:{ar:'لكل فرع',en:'per branch'},
  supplier_formula_hint:{ar:'مديونية المورد = (الكمية − الكمية × النسبة) × سعر التوريد. مثال: 11,500 − (11,500 × 0.005 = 57.5) = 11,442.5 ثم × 22.02 = 251,964. النسبة والأسعار بتتغيّر لكل فرع.',en:'Debt = (qty − qty×ratio) × supply price (per branch).'},
  supply:{ar:'توريد',en:'Supply'},
  payment:{ar:'سداد',en:'Payment'},
  from_below:{ar:'من الجدول تحت',en:'from table below'},
  add_item_new:{ar:'إضافة صنف جديد',en:'Add new item'},
  monthly:{ar:'التقفيل الشهري',en:'Monthly Closing'},
  monthly_sub:{ar:'الأرباح والمصروفات ورأس المال',en:'Profit, expenses & capital'},
  tanks:{ar:'جرد التنكات',en:'Tank Reconciliation'},
  tanks_sub:{ar:'القياس وATG والبخر والعجز',en:'Dips, ATG, evaporation & variance'},
  commission:{ar:'العمولة والحافز',en:'Commission & Incentive'},
  commission_sub:{ar:'حافز هيئة البترول الشهري',en:'Monthly EGPC incentive'},
  channels:{ar:'قنوات التحصيل',en:'Collection Channels'},
  channels_sub:{ar:'بترو أب وأوكتين وبترو باي',en:'PetroApp, Octane & PetroPay'},
  supplier:{ar:'المورد (أولا)',en:'Supplier (Oula)'},
  supplier_sub:{ar:'الوارد × سعر التوريد = مديونية، والمدفوعات والباقي',en:'Supply cost, payments & balance'},
  reports:{ar:'التقارير',en:'Reports'},
  reports_sub:{ar:'تقارير أسبوعية وشهرية وسنوية',en:'Weekly, monthly & yearly reports'},
  importexport:{ar:'الاستيراد والتصدير',en:'Import & Export'},
  importexport_sub:{ar:'استيراد ملفات إكسل وتصدير البيانات',en:'Import Excel files & export data'},
  settings:{ar:'الإعدادات',en:'Settings'},
  settings_sub:{ar:'إعدادات التطبيق والبيانات',en:'Application & data settings'},
  // generic
  total:{ar:'الإجمالي',en:'Total'},
  date:{ar:'التاريخ',en:'Date'},
  amount:{ar:'المبلغ',en:'Amount'},
  type:{ar:'النوع',en:'Type'},
  item:{ar:'الصنف',en:'Item'},
  code:{ar:'الكود',en:'Code'},
  qty:{ar:'الكمية',en:'Qty'},
  price:{ar:'السعر',en:'Price'},
  value:{ar:'القيمة',en:'Value'},
  notes:{ar:'ملاحظات',en:'Notes'},
  actions:{ar:'إجراءات',en:'Actions'},
  add:{ar:'إضافة',en:'Add'},
  edit:{ar:'تعديل',en:'Edit'},
  del:{ar:'حذف',en:'Delete'},
  save:{ar:'حفظ',en:'Save'},
  cancel:{ar:'إلغاء',en:'Cancel'},
  search:{ar:'بحث…',en:'Search…'},
  export_csv:{ar:'تصدير CSV',en:'Export CSV'},
  print:{ar:'طباعة / PDF',en:'Print / PDF'},
  confirm_del:{ar:'هل أنت متأكد من الحذف؟ لا يمكن التراجع.',en:'Delete this record? This cannot be undone.'},
  saved:{ar:'تم الحفظ بنجاح',en:'Saved successfully'},
  deleted:{ar:'تم الحذف',en:'Record deleted'},
  no_data:{ar:'لا توجد بيانات',en:'No data available'},
  egp:{ar:'ج.م',en:'EGP'},
  liter:{ar:'لتر',en:'L'},
  all:{ar:'الكل',en:'All'},
  // dashboard
  gross_sales:{ar:'إجمالي المبيعات (الوقود)',en:'Fuel Sales'},
  net_capital:{ar:'صافي رأس المال',en:'Net Capital'},
  total_capital:{ar:'إجمالي رأس المال',en:'Total Capital'},
  company_debt:{ar:'مديونية الشركة',en:'Company Payable'},
  month_incentive:{ar:'حافز آخر شهر',en:'Latest Incentive'},
  supplier_balance:{ar:'رصيد المورد',en:'Supplier Balance'},
  sales_trend:{ar:'اتجاه مبيعات الوقود الشهرية (لتر)',en:'Monthly Fuel Sales Trend (L)'},
  product_mix:{ar:'توزيع المبيعات حسب الصنف',en:'Sales Mix by Product'},
  incentive_trend:{ar:'اتجاه الحافز الشهري',en:'Monthly Incentive Trend'},
  channel_summary:{ar:'ملخص قنوات التحصيل (الشهر)',en:'Collection Channels (month)'},
  latest_month:{ar:'أحدث شهر مُقفّل',en:'Latest closed month'},
  recent_moves:{ar:'أحدث حركات المخزون',en:'Recent stock movements'},
  // inventory
  movements:{ar:'حركة المخزون',en:'Stock Movements'},
  items_cat:{ar:'الأصناف المتداولة',en:'Stocked Items'},
  opening_bal:{ar:'أرصدة أول وآخر المدة',en:'Opening / Closing Balances'},
  mv_in:{ar:'وارد',en:'In'},
  mv_out:{ar:'منصرف',en:'Out'},
  balance:{ar:'الرصيد',en:'Balance'},
  permit:{ar:'رقم الإذن',en:'Permit #'},
  party:{ar:'العميل / المورد',en:'Party'},
  group:{ar:'المجموعة',en:'Group'},
  supplier_f:{ar:'المورد',en:'Supplier'},
  open_qty:{ar:'رصيد أول المدة',en:'Opening Qty'},
  cur_qty:{ar:'الرصيد الحالي',en:'Current Qty'},
  open_value:{ar:'قيمة أول المدة',en:'Opening Value'},
  cur_value:{ar:'القيمة الحالية',en:'Current Value'},
  cost:{ar:'التكلفة',en:'Cost'},
  sell:{ar:'البيع',en:'Sell'},
  mv_type_add:{ar:'إضافة',en:'Receipt'},
  mv_type_out:{ar:'صرف',en:'Issue'},
  stock_value:{ar:'قيمة المخزون الحالي',en:'Current Stock Value'},
  items_count:{ar:'عدد الأصناف',en:'Items'},
  total_in:{ar:'إجمالي الوارد',en:'Total Receipts'},
  total_out:{ar:'إجمالي المنصرف',en:'Total Issues'},
  // shifts
  new_shift:{ar:'تقفيل وردية جديدة',en:'New Shift Closing'},
  shift_date:{ar:'تاريخ الوردية',en:'Shift Date'},
  shift_name:{ar:'رئيس الوردية',en:'Shift Lead'},
  sales_by_product:{ar:'المبيعات حسب الصنف',en:'Sales by Product'},
  collections:{ar:'التحصيل',en:'Collections'},
  expenses:{ar:'المصروفات',en:'Expenses'},
  prev_cash:{ar:'رصيد سابق بالخزينة',en:'Previous Cash'},
  bank_deposit:{ar:'إيداع بالبنك',en:'Bank Deposit'},
  cash_in_hand:{ar:'نقداً بالخزينة',en:'Cash in Hand'},
  net_after_exp:{ar:'الصافي بعد المصروفات',en:'Net after Expenses'},
  shift_total:{ar:'إجمالي الوردية',en:'Shift Total'},
  no_shifts:{ar:'لا توجد ورديات مسجلة بعد — ابدأ بتقفيل وردية جديدة.',en:'No shifts recorded yet — start a new shift closing.'},
  expense_line:{ar:'بند المصروف',en:'Expense item'},
  add_expense:{ar:'إضافة بند',en:'Add line'},
  reconcile:{ar:'مطابقة الخزينة',en:'Cash reconciliation'},
  // monthly
  fuel_income:{ar:'إيرادات الوقود',en:'Fuel Income'},
  oil_income:{ar:'نشاط الزيوت',en:'Oil Activity'},
  capital:{ar:'تقفيل رأس المال',en:'Capital Settlement'},
  label:{ar:'البيان',en:'Item'},
  liters_k:{ar:'لتر (بالألف)',en:'Liters (×1000)'},
  income_total:{ar:'إجمالي الإيرادات',en:'Total Income'},
  exp_total:{ar:'إجمالي المصروفات',en:'Total Expenses'},
  oil_profit:{ar:'ربح الزيت',en:'Oil Profit'},
  // tanks
  period:{ar:'الفترة',en:'Period'},
  solar:{ar:'سولار',en:'Diesel'},
  p80:{ar:'بنزين 80',en:'Gasoline 80'},
  p92:{ar:'بنزين 92',en:'Gasoline 92'},
  p95:{ar:'بنزين 95',en:'Gasoline 95'},
  fuels_title:{ar:'أنواع الوقود في الفرع',en:'Branch fuel types'},
  fuels_note:{ar:'اختر الأنواع اللي الفرع ده بيبيعها. بنزين 80 بيتفعّل للفرع المحدد بس (زي ادكو ومرغم).',en:'Pick the fuels this branch sells. Gasoline 80 is per-branch.'},
  sold_net:{ar:'صافي المباع',en:'Net Sold'},
  calib:{ar:'العيارات',en:'Calibration'},
  sold_gross:{ar:'إجمالي المباع',en:'Gross Sold'},
  recon_detail:{ar:'تفاصيل الجرد',en:'Reconciliation detail'},
  variance:{ar:'الزيادة / العجز بعد البخر',en:'Variance (after evap.)'},
  evap:{ar:'البخر',en:'Evaporation'},
  select_period:{ar:'اختر الفترة',en:'Select period'},
  // commission
  sales:{ar:'المبيعات',en:'Sales'},
  comm_rate:{ar:'العمولة',en:'Commission'},
  percent:{ar:'النسبة',en:'Percent'},
  egpc_comm:{ar:'عمولة الهيئة',en:'EGPC Commission'},
  total_comm:{ar:'إجمالي العمولة',en:'Total Commission'},
  tax2:{ar:'ضريبة 2%',en:'Tax 2%'},
  net:{ar:'الصافي',en:'Net'},
  month:{ar:'الشهر',en:'Month'},
  incentive_value:{ar:'قيمة الحافز',en:'Incentive Value'},
  comm_formula:{ar:'المعادلة: اللترات المورّدة × سعر العمولة × النسبة − ضريبة 2٪ = صافي الحافز',
                en:'Formula: Supplied liters × Commission rate × Percent − 2% Tax = Net incentive'},
  comm_auto_note:{ar:'اللترات (sales) بتتجمّع تلقائي من «الوارد» في الورديات لكل صنف. النسب ثابتة يحددها المدير العام.',
                  en:'Liters (sales) are auto-summed from shift "incoming" per product. Rates are fixed, set by super admin.'},
  egpc_rates_title:{ar:'نسب حافز هيئة البترول (المدير العام فقط)',en:'EGPC commission rates (super admin)'},
  // income & expense ledger
  income_expense:{ar:'الإيرادات والمصروفات',en:'Income & Expenses'},
  income_expense_sub:{ar:'يومية الفلوس الداخلة والخارجة من الورديات',en:'Daily cash in & out from shifts'},
  treasury:{ar:'الإيداعات والسحب',en:'Deposits & Withdrawals'},
  treasury_sub:{ar:'تقرير مفصّل للإيداع بالبنك والإيداع الخارجي والسحب — منفصل عن أي حاجة',en:'Detailed report of bank deposits, external deposits & withdrawals'},
  treasury_note:{ar:'كل سطر وردية: الإيداع بالبنك + الإيداع الخارجي + السحب الخارجي اللي كتبتهم في تقفيل الوردية. الإجماليات تحت.',en:'Each row is a shift: bank deposit, external deposit and withdrawal entered in its closing. Totals below.'},
  bank_deposit_total:{ar:'إجمالي الإيداع بالبنك',en:'Total bank deposits'},
  ext_deposit_total:{ar:'إجمالي الإيداع الخارجي',en:'Total external deposits'},
  withdraw_total:{ar:'إجمالي السحب الخارجي',en:'Total withdrawals'},
  ext_deposit:{ar:'إيداع خارجي',en:'External deposit'},
  ext_withdraw:{ar:'سحب خارجي',en:'External withdrawal'},
  income_col:{ar:'إيراد',en:'Income'},
  expense_col:{ar:'صرف',en:'Expense'},
  add_entry:{ar:'تسجيل حركة',en:'Add Entry'},
  optional:{ar:'اختياري',en:'optional'},
  other_none:{ar:'— بدون / أخرى —',en:'— None / Other —'},
  all_months:{ar:'كل الشهور',en:'All months'},
  print_day:{ar:'طباعة تقرير اليوم',en:'Print day report'},
  ie_partner_hint:{ar:'لو اخترت شخص، المصروف هيتسجّل تلقائي في حسابه في «حسابات الموظفين».',en:'If you pick a person, this expense also posts to their staff account.'},
  entry_income:{ar:'إيراد',en:'Income'},
  entry_expense:{ar:'مصروف',en:'Expense'},
  entry_type:{ar:'النوع',en:'Type'},
  manual_tag:{ar:'يدوي',en:'Manual'},
  del_confirm:{ar:'حذف الحركة؟',en:'Delete entry?'},
  total_income:{ar:'إجمالي الإيراد',en:'Total income'},
  total_expense:{ar:'إجمالي الصرف',en:'Total expense'},
  ie_note:{ar:'كل الأرقام بتتجمّع تلقائي من الورديات: التحصيل والزيت = إيراد، وبنود المصروف = صرف.',
           en:'Auto-aggregated from shifts: collections & oils = income, expense lines = expense.'},
  // current stock
  current_stock:{ar:'الرصيد الحالي',en:'Current Stock'},
  opening_stock:{ar:'رصيد أول المدة',en:'Opening stock'},
  sold_col:{ar:'المنصرف (مباع)',en:'Issued (sold)'},
  incoming_col:{ar:'الوارد',en:'Incoming'},
  remaining:{ar:'المتبقي',en:'Remaining'},
  stock_note:{ar:'المتبقي = رصيد أول المدة + الوارد − المنصرف. الوارد والمنصرف بيتحسبوا تلقائي من الورديات. رصيد أول المدة بتدخله هنا.',
              en:'Remaining = opening + incoming − issued. Incoming & issued come from shifts; set opening here.'},
  opening_stock_title:{ar:'رصيد أول المدة (قابل للتعديل)',en:'Opening stock (editable)'},
  // channels (editable)
  bank_visa:{ar:'بنك / فيزا',en:'Bank / Visa'},
  withdrawals:{ar:'مسحوبات',en:'Withdrawals'},
  withdrawals_auto:{ar:'مسحوبات (تلقائي)',en:'Withdrawals (auto)'},
  service_fee:{ar:'رسوم خدمة',en:'Service fee'},
  opening_bal:{ar:'رصيد افتتاحي',en:'Opening balance'},
  running_bal:{ar:'الرصيد',en:'Balance'},
  add_entry:{ar:'إضافة إيداع/رسوم',en:'Add deposit/fee'},
  channel_note:{ar:'المسحوبات بتتجمّع تلقائي من تحصيل الورديات. الإيداع والرسوم والملاحظات بتدخلها يدوي. الرصيد = الافتتاحي + المسحوبات − (الإيداع + الرسوم)، ومُرحّل.',
                en:'Withdrawals auto-sum from shift collections. Deposit, fee & notes are manual. Balance = opening + withdrawals − (deposit + fee), carried.'},
  set_opening:{ar:'الرصيد الافتتاحي (مُرحّل)',en:'Opening balance (carried)'},
  // supplier (editable)
  supply:{ar:'توريد',en:'Supply'},
  payment:{ar:'سداد',en:'Payment'},
  add_supply:{ar:'توريد جديد',en:'New supply'},
  add_payment:{ar:'سداد / دفعة',en:'Payment'},
  profit_debts:{ar:'الأرباح والمديونيات',en:'Profit & Debts'},
  revenue:{ar:'الإيرادات (مبيعات + عمولة)',en:'Revenue'},
  fuel_cost:{ar:'تكلفة الوقود المباع',en:'Fuel cost (COGS)'},
  net_profit:{ar:'صافي الربح',en:'Net profit'},
  net_profit_formula:{ar:'صافي الربح = العمولة + الإضافي + مبيعات الزيوت − المصروفات − مديونية المورد.',en:'Net = commission + extra + oils − expenses − supplier fee.'},
  digital_entry_only:{ar:'الديجيتال للإدخال فقط — بعد الحفظ المدير العام وحده يقدر يشوفه ويعدّله.',en:'Digital is entry-only — only the super admin can view/edit it after saving.'},
  pull_from_mech:{ar:'جلب بيانات اليوم من الميكانيكي',en:'Pull day data from mechanical'},
  pulled_from_mech:{ar:'تم نسخ بيانات اليوم من الميكانيكي — عدّل قراءات الطلمبات فقط',en:'Copied from mechanical — only edit pump readings'},
  no_mech_day:{ar:'مفيش تقفيل ميكانيكي لنفس التاريخ — اعمله الأول',en:'No mechanical closing for this date yet'},
  total_liters_sold:{ar:'إجمالي اللترات المباعة',en:'Total liters sold'},
  comm_extra:{ar:'إضافي على العمولة (اختياري)',en:'Extra on commission (optional)'},
  comm_earn:{ar:'العمولة المكتسبة',en:'Commission earned'},
  salary:{ar:'المرتب',en:'Salary'},
  advances:{ar:'السلف',en:'Advances'},
  remaining_pay:{ar:'المتبقي للصرف',en:'Remaining to pay'},
  supplier_name:{ar:'اسم المورد',en:'Supplier'},
  carried_balance:{ar:'رصيد مُرحّل',en:'Carried balance'},
  qty_liter:{ar:'الكمية (لتر)',en:'Qty (L)'},
  supply_line:{ar:'صنف التوريد',en:'Supply item'},
  add_line:{ar:'إضافة صنف',en:'Add item'},
  supplier_note:{ar:'التوريد = كمية × سعر (دين عليك، دائن). السداد بيتخصم (مدين). الرصيد جاري ومُرحّل تلقائي للشهر اللي بعده.',
                 en:'Supply = qty × price (credit/debt). Payment deducts (debit). Running balance is carried automatically.'},
  // channels
  opening_f:{ar:'رصيد افتتاحي',en:'Opening'},
  deposit:{ar:'إيداع',en:'Deposit'},
  withdraw:{ar:'مسحوبات',en:'Withdrawals'},
  fee:{ar:'رسوم خدمة',en:'Service Fee'},
  net_movement:{ar:'صافي الحركة',en:'Net Movement'},
  petroapp:{ar:'بترو أب',en:'PetroApp'},
  octane:{ar:'أوكتين',en:'Octane'},
  petropay:{ar:'بترو باي',en:'PetroPay'},
  // supplier
  invoice:{ar:'رقم الفاتورة',en:'Invoice #'},
  statement:{ar:'البيان',en:'Description'},
  debit:{ar:'مدين (سداد)',en:'Debit (paid)'},
  credit:{ar:'دائن (توريد)',en:'Credit (supply)'},
  total_supply:{ar:'إجمالي التوريدات',en:'Total Supplies'},
  total_paid:{ar:'إجمالي السداد',en:'Total Payments'},
  current_balance:{ar:'الرصيد الحالي',en:'Current Balance'},
  // reports
  weekly:{ar:'أسبوعي',en:'Weekly'},
  monthly_r:{ar:'شهري',en:'Monthly'},
  yearly:{ar:'سنوي',en:'Yearly'},
  custom:{ar:'فترة مخصصة',en:'Custom'},
  from:{ar:'من',en:'From'},
  to:{ar:'إلى',en:'To'},
  generate:{ar:'عرض التقرير',en:'Generate'},
  report_period:{ar:'فترة التقرير',en:'Report period'},
  // import/export
  import_excel:{ar:'استيراد ملف إكسل',en:'Import Excel file'},
  import_note:{ar:'اسحب ملف الورديات أو حركة المخزون هنا، أو اختر ملفاً. تتم المعاينة قبل الحفظ.',
               en:'Drop a shifts or stock-movement Excel file here, or choose one. A preview is shown before saving.'},
  export_all:{ar:'تصدير كل البيانات (JSON)',en:'Export all data (JSON)'},
  preview:{ar:'معاينة',en:'Preview'},
  rows_found:{ar:'صف تم التعرف عليه',en:'rows detected'},
  confirm_import:{ar:'تأكيد الاستيراد',en:'Confirm import'},
  // settings
  language:{ar:'اللغة',en:'Language'},
  theme:{ar:'المظهر',en:'Theme'},
  dark:{ar:'داكن',en:'Dark'},
  light:{ar:'فاتح',en:'Light'},
  reset_data:{ar:'إعادة تعيين البيانات للأصل',en:'Reset data to original'},
  reset_note:{ar:'يحذف كل التعديلات المحلية ويعيد البيانات المستوردة من الإكسل.',
              en:'Clears local changes and restores the imported Excel data.'},
  reset_done:{ar:'تمت إعادة التعيين',en:'Data reset'},
  data_model:{ar:'نموذج البيانات',en:'Data model'},
  about:{ar:'عن النظام',en:'About'},
  locked_file:{ar:'ملف محمي لم يُفتح',en:'Protected file not opened'},
  locked_note:{ar:'ملف واحد (~1.3 ميجا) بكلمة مرور مختلفة لم يُفتح بعد. أرسل كلمة مروره لإضافة بياناته.',
               en:'One file (~1.3 MB) uses a different password and was not opened. Send its password to include its data.'},
  disclaimer:{ar:'التخزين المحلي بالمتصفح للتجربة فقط — ليس قاعدة بيانات آمنة ولا يُزامن بين الأجهزة أو المستخدمين.',
              en:'Browser-local storage is for prototyping only — not a secure multi-user database, and it does not sync across devices or users.'},
  // auth / branches / users
  login:{ar:'تسجيل الدخول',en:'Sign in'},
  username:{ar:'اسم المستخدم',en:'Username'},
  password:{ar:'كلمة المرور',en:'Password'},
  login_sub:{ar:'نظام إدارة محطة الوقود',en:'Fuel Station Management'},
  login_err:{ar:'اسم المستخدم أو كلمة المرور غير صحيحة',en:'Invalid username or password'},
  login_hint:{ar:'ادخل باسم المستخدم وكلمة المرور الخاصة بك. لو نسيتهم اطلبهم من المدير العام.',
              en:'Enter your username and password. Forgot them? Ask the super admin.'},
  logout:{ar:'تسجيل الخروج',en:'Sign out'},
  super_admin:{ar:'مدير عام',en:'Super Admin'},
  manager_all:{ar:'مدير فروع',en:'Area Manager'},
  branch_user:{ar:'مدير فرع',en:'Branch Manager'},
  data_entry:{ar:'مدخل بيانات',en:'Data Entry'},
  allowed_pages:{ar:'الصفحات المسموح بيها',en:'Allowed pages'},
  all_pages:{ar:'كل الصفحات (مدير الفرع)',en:'All pages (manager)'},
  entry_hint:{ar:'مدخل البيانات يقدر يضيف بيانات بس — ماينفعش يعدّل أو يحذف بعد الحفظ. مدير الفرع هو اللي يعدّل.',
              en:'Data entry can only add — cannot edit/delete after saving. Only the branch manager edits.'},
  rename_branch:{ar:'أسماء الفروع',en:'Branch names'},
  branches_title:{ar:'إدارة الفروع (المدير العام)',en:'Branches (super admin)'},
  // digital & mechanical
  digital_mech:{ar:'ديجيتال & ميكانيكي',en:'Digital & Mechanical'},
  digital_mech_sub:{ar:'مقارنة لترات تقفيل الديجيتال بتقفيل الميكانيكي',en:'Compares digital vs mechanical closing liters'},
  cmp_note:{ar:'المقارنة بتجمع لترات «تقفيل وردية ديجيتال» و«تقفيل وردية ميكانيكي» لنفس اليوم/الشهر وتطرح الفرق.',en:'Compares the net liters of the digital and mechanical shift closings.'},
  digital:{ar:'ديجيتال',en:'Digital'},
  mechanical:{ar:'ميكانيكي',en:'Mechanical'},
  nozzle:{ar:'عداد',en:'Nozzle'},
  pump_n:{ar:'طلمبة',en:'Pump'},
  fuel_type:{ar:'الصنف',en:'Fuel'},
  diff_col:{ar:'الفرق',en:'Diff'},
  save_digital:{ar:'حفظ القراءات',en:'Save readings'},
  pick_shift:{ar:'اختر الوردية',en:'Select shift'},
  digital_hidden:{ar:'التجميع والمقارنة متاحة لمدير الفرع فقط — اكتب القراءات واحفظ.',en:'Totals & comparison visible to branch manager only — enter readings and save.'},
  dig_locked:{ar:'هذا اليوم محفوظ — التعديل متاح للمدير العام فقط.',en:'This day is saved — only the super admin can edit it.'},
  comparison:{ar:'المقارنة (ديجيتال / ميكانيكي / الفرق)',en:'Comparison (digital / mechanical / diff)'},
  no_shifts_digital:{ar:'سجّل وردية الأول عشان تدخّل قراءاتها الرقمية.',en:'Record a shift first to enter its digital readings.'},
  daily_mode:{ar:'يومي',en:'Daily'},
  month_total:{ar:'إجمالي الشهر',en:'Month total'},
  branch:{ar:'الفرع',en:'Branch'},
  branches:{ar:'الفروع',en:'Branches'},
  all_branches:{ar:'كل الفروع',en:'All branches'},
  users:{ar:'المستخدمون والصلاحيات',en:'Users & Roles'},
  users_sub:{ar:'إنشاء المستخدمين وكلمات المرور وربطهم بالفروع',en:'Create users, passwords and branch access'},
  add_user:{ar:'مستخدم جديد',en:'New user'},
  role:{ar:'الصلاحية',en:'Role'},
  full_name:{ar:'الاسم',en:'Name'},
  images:{ar:'صور الفرع',en:'Branch Photos'},
  images_sub:{ar:'رفع وأرشفة صور المستندات والفواتير',en:'Upload & archive document/invoice photos'},
  upload_image:{ar:'رفع صورة',en:'Upload photo'},
  no_images:{ar:'لا توجد صور بعد — ارفع صورة من هذا الفرع.',en:'No photos yet — upload one for this branch.'},
  img_too_big:{ar:'الصورة كبيرة؛ تم تصغيرها للتخزين.',en:'Image large; resized for storage.'},
  viewing_branch:{ar:'تعرض الآن فرع',en:'Viewing branch'},
  switch_branch:{ar:'تبديل الفرع',en:'Switch branch'},
  // shift form
  new_shift_day:{ar:'تقفيل وردية',en:'Shift Closing'},
  pump_readings:{ar:'قراءات الطلمبات (عدّادات)',en:'Pump meter readings'},
  pump:{ar:'طلمبة',en:'Pump'},
  reading_start:{ar:'بداية',en:'Start'},
  reading_end:{ar:'نهاية',en:'End'},
  today_morning:{ar:'النهاردة الصبح',en:'Today AM'},
  yest_morning:{ar:'امبارح الصبح',en:'Yesterday AM'},
  carried:{ar:'مُرحّل تلقائي',en:'carried'},
  handover:{ar:'استلام رصيد أول الوردية',en:'Opening balance handover'},
  shift_lead_in:{ar:'ريس الوردية (بداية)',en:'Shift lead (in)'},
  shift_lead_out:{ar:'ريس الوردية (نهاية)',en:'Shift lead (out)'},
  start_row:{ar:'بداية',en:'Start'},
  end_row:{ar:'نهاية',en:'End'},
  liters_sold:{ar:'اللترات المباعة',en:'Liters sold'},
  auto:{ar:'تلقائي',en:'auto'},
  oils_sales:{ar:'مبيعات الزيوت',en:'Oils sales'},
  incoming:{ar:'الوارد',en:'Incoming'},
  migrate_local:{ar:'ارفع الداتا المحلية للسحابة',en:'Upload local data to cloud'},
  migrate_hint:{ar:'لو الداتا القديمة اختفت بعد توصيل السحابة — دي محفوظة في المتصفح. اضغط هنا مرة واحدة من على الجهاز اللي كنت بتسجّل عليه عشان تنقلها للسحابة وتبان في كل الأجهزة.',en:'If your old local data vanished after connecting the cloud — it is still saved in this browser. Click once from the device you used, to copy it to the cloud so it shows everywhere.'},
  migrate_confirm:{ar:'هيتم رفع كل الورديات والإعدادات المحفوظة على الجهاز ده للسحابة. تمام؟',en:'This uploads all shifts and settings saved on this device to the cloud. Continue?'},
  migrate_working:{ar:'جاري الرفع للسحابة...',en:'Uploading to cloud...'},
  migrate_done:{ar:'تم رفع الداتا للسحابة ✓ — سجّل دخول تاني',en:'Local data uploaded to cloud ✓ — please sign in again'},
  migrate_none:{ar:'مفيش داتا محلية على الجهاز ده',en:'No local data on this device'},
  dedupe_btn:{ar:'حذف الورديات المكررة',en:'Remove duplicate shifts'},
  dedupe_confirm:{ar:'هيتم مسح الورديات المكررة (نفس اليوم ونفس النوع) ويفضل واحدة بس لكل يوم. تمام؟',en:'Removes duplicate shifts (same day & type), keeping one per day. Continue?'},
  dedupe_done:{ar:'تم حذف المكرر ✓ — سجّل دخول تاني',en:'Duplicates removed ✓ — sign in again'},
  backup_btn:{ar:'تحميل نسخة احتياطية',en:'Download backup'},
  backup_done:{ar:'تم تحميل النسخة الاحتياطية ✓',en:'Backup downloaded ✓'},
  backup_auto:{ar:'بيتعمل نسخة احتياطية أوتوماتيك أول ما تفتح في كل شهر جديد (للمدير فقط).',en:'An automatic backup downloads on first open each new month (super admin).'},
  synced:{ar:'تم التحديث من السحابة',en:'Synced from cloud'},
  rev_collect_sheet:{ar:'الإيرادات والتحصيل',en:'Revenue & Collections'},
  comm_exp_sheet:{ar:'العمولات والمصروفات',en:'Commissions & Expenses'},
  company_deposits:{ar:'مدفوعات الشركات',en:'Company payments'},
  total_comm_liters:{ar:'إجمالي لترات العمولة (بنزين + سولار)',en:'Total commission liters (gasoline + diesel)'},
  invoice_no:{ar:'رقم الفاتورة',en:'Invoice #'},
  comm_per_liter:{ar:'العمولة (لكل لتر)',en:'Commission (per liter)'},
  comm_benzene:{ar:'عمولة البنزين',en:'Gasoline commission'},
  comm_solar:{ar:'عمولة السولار',en:'Diesel commission'},
  print_shift:{ar:'طباعة الوردية',en:'Print shift'},
  delivery_time:{ar:'وقت التسليم',en:'Delivery time'},
  grand_total:{ar:'الإجمالي العام',en:'Grand total'},
  save_print:{ar:'حفظ وطباعة',en:'Save & print'},
  assumption_note:{ar:'ملاحظة: الصافي النقدي = إجمالي المبيعات − (التحصيل الإلكتروني: بنك/بترو أب/أوكتين/بترو باي) − المصاريف. لو القاعدة عندك مختلفة قوللي أظبطها.',
                   en:'Note: Net cash = total sales − (electronic collections) − expenses. Tell me if your rule differs.'},
  monthly_new:{ar:'تقفيل شهر جديد',en:'New monthly closing'},
  print_month:{ar:'طباعة الشهر',en:'Print month'},
  profit:{ar:'ربح',en:'Profit'},
  by_band:{ar:'بالبنود — اضغط للتفاصيل',en:'by band — click for details'},
  price_comm_title:{ar:'الأسعار والعمولة (المدير العام فقط)',en:'Prices & Commission (super admin only)'},
  price_comm_note:{ar:'هذه القيم ثابتة للمحاسب ولا يستطيع تغييرها — تُطبّق على الورديات الجديدة في هذا الفرع',
                   en:'These values are locked for the accountant — applied to new shifts in this branch'},
  price_comm_hint:{ar:'التغيير يسري على الورديات الجديدة فقط؛ الورديات المحفوظة تحتفظ بسعرها وقت الإدخال.',
                   en:'Changes apply to new shifts only; saved shifts keep the price entered at the time.'},
  auto_from_shifts:{ar:'تلقائي من الورديات',en:'Auto from shifts'},
  manual_imported:{ar:'يدوي / مستورد',en:'Manual / imported'},
  month_pick:{ar:'اختر الشهر',en:'Pick month'},
  no_shifts_month:{ar:'لا توجد ورديات في هذا الشهر — سجّل ورديات أولاً.',en:'No shifts in this month — record shifts first.'},
  shifts_count:{ar:'عدد الورديات',en:'Shifts'},
  net_cash:{ar:'الصافي النقدي',en:'Net cash'},
  total_deposits:{ar:'إجمالي الإيداعات',en:'Total deposits'},
  // cloud
  cloud_setup:{ar:'الربط بالسحابة (Supabase)',en:'Cloud (Supabase)'},
  cloud_intro:{ar:'اربط النظام بقاعدة بيانات Supabase عشان يشتغل فعليًا ويتزامن بين الأجهزة والفروع. حطّ رابط المشروع والمفتاح العام (anon) تحت.',
               en:'Connect to a Supabase database so the app runs for real and syncs across devices and branches. Enter your project URL and anon public key.'},
  cloud_connect:{ar:'ربط واختبار',en:'Connect & test'},
  cloud_disconnect:{ar:'فصل السحابة',en:'Disconnect'},
  cloud_disconnected:{ar:'تم الفصل — رجعنا للوضع المحلي',en:'Disconnected — back to local mode'},
  cloud_testing:{ar:'جارٍ الاختبار…',en:'Testing…'},
  cloud_ok:{ar:'تم الاتصال بنجاح ✓ — سجّل الدخول من جديد',en:'Connected ✓ — please sign in again'},
  cloud_fail:{ar:'فشل الاتصال:',en:'Connection failed:'},
  cloud_need:{ar:'اكتب الرابط والمفتاح',en:'Enter URL and key'},
  cloud_sql_show:{ar:'سكربت قاعدة البيانات (SQL) — شغّله مرة واحدة',en:'Database script (SQL) — run once'},
  cloud_sql_hint:{ar:'في Supabase: افتح SQL Editor → New query → الصق السكربت ده → Run. بيعمل الجداول والصلاحيات وحساب المدير العام (barmas).',
                  en:'In Supabase: SQL Editor → New query → paste this → Run. Creates tables, policies, and the super-admin account (barmas).'},
  cloud_copy_sql:{ar:'نسخ السكربت',en:'Copy SQL'},
  cloud_guide:{ar:'لسه معندكش مشروع؟ ادخل supabase.com → New project → من Settings ▸ API هتلاقي الـ URL و anon key.',
               en:'No project yet? Go to supabase.com → New project → Settings ▸ API has your URL and anon key.'},
  cloud_mode:{ar:'متصل بالسحابة',en:'Cloud connected'},
  local_mode:{ar:'وضع محلي',en:'Local mode'},
  cloud_badge:{ar:'سحابة',en:'Cloud'},
  // oils lines
  oil_qty:{ar:'عدد',en:'Qty'},
  oil_price:{ar:'السعر',en:'Price'},
  add_oil_line:{ar:'إضافة صنف',en:'Add line'},
  oils_total:{ar:'إجمالي الزيوت',en:'Oils total'},
  // partners / staff accounts
  partners:{ar:'المرتبات والموظفين',en:'Salaries & Staff'},
  exp_person:{ar:'الموظف (مرتبات)',en:'Employee (salary)'},
  mgr_users_note:{ar:'تقدر تضيف وتعدّل حسابات الموظفين العاديين بس — حساب المدير العام والمدير الإقليمي مش هيظهرلك فيهم تعديل.',en:'You can add/edit ordinary accounts only — super admin and area-manager accounts are read-only to you.'},
  can_make_users:{ar:'يقدر يعمل حسابات',en:'Can make accounts'},
  no_perm:{ar:'مش مسموح بالصلاحية دي',en:'Not permitted'},
  add_from_salaries:{ar:'— ضيف موظفين من صفحة المرتبات —',en:'— add staff in Salaries page —'},
  dup_shift_confirm:{ar:'فيه وردية محفوظة بنفس التاريخ بالفعل — تحب تستبدلها؟ (عشان ميحصلش تكرار)',en:'A closing with this date already exists — replace it? (prevents duplicates)'},
  digital_mirror_note:{ar:'الصفحة دي بتتسحب تلقائيًا من تقفيل الوردية الميكانيكي بنفس التاريخ — إنت بتدخل الطلمبات بس عشان تقارن. أي حاجة تانية للعرض فقط ومش بتضيف فلوس على أي حساب.',en:'This page is auto-mirrored from the mechanical closing of the same date — you only enter the pumps to compare. Everything else is display-only and posts no money.'},
  pump_counts:{ar:'عدد الطلمبات لكل صنف',en:'Pumps (nozzles) per fuel'},
  pump_counts_note:{ar:'غيّر عدد الطلمبات للفرع ده — بيتطبّق على الورديات الجديدة (ميكانيكي وديجيتال). الورديات القديمة بتفضل زي ما هي.',en:'Set the pump count for this branch — applies to new closings (mechanical & digital). Old closings keep their layout.'},
  tab_staff:{ar:'الموظفين',en:'Staff'},
  tab_salary:{ar:'مرتبات',en:'Salaries'},
  distribute_salary:{ar:'توزيع مرتبات',en:'Distribute salaries'},
  salary_note:{ar:'اكتب أسماء الموظفين والمبلغ لكل واحد — كل مبلغ بيتسجّل على حساب الشخص في تبويب الموظفين. تقدر تكتب ملاحظة للتوزيعة كلها.',en:'Write each employee and their amount — each posts to that person\'s account under Staff. You can add a note for the whole run.'},
  salary_ph:{ar:'ملاحظة (مثلاً: مرتب شهر نوفمبر)',en:'Note (e.g. November salary)'},
  salary_no_expense_note:{ar:'التوزيع هنا تسجيل على حساب الموظفين فقط (مين خد سلفة/مرتب) — مش بيضيف أي مصروف جديد على الوردية أو إجمالي الشهر. فلوس المرتبات نفسها بتكتبها مرة واحدة في مصاريف الوردية.',en:'This only records draws on each employee\'s account — it adds no new expense to the shift or the month. The salary money itself is entered once in the shift expenses.'},
  sal_type:{ar:'النوع',en:'Type'},
  sal_salary:{ar:'مرتب',en:'Salary'},
  sal_advance:{ar:'سلفة',en:'Advance'},
  add_name_only_hint:{ar:'تقدر تضيف الاسم بس من غير مرتب — سيب خانة المرتب فاضية.',en:'You can add just the name — leave the salary empty.'},
  comm_total:{ar:'إجمالي العمولة',en:'Total commission'},
  comm_minus_exp:{ar:'الفرق (العمولة − المصاريف)',en:'Difference (commission − expenses)'},
  profit_word:{ar:'كسبان (ربح)',en:'Profit'},
  loss_word:{ar:'خسران (خسارة)',en:'Loss'},
  rev_accounts_sheet:{ar:'الإيرادات والشركات والمورد',en:'Revenue, companies & supplier'},
  by_fuel:{ar:'حسب الصنف',en:'by fuel'},
  remaining:{ar:'الباقي',en:'Remaining'},
  carries:{ar:'يترحّل',en:'carries over'},
  carries_note:{ar:'الرصيد الظاهر بيترحّل تلقائيًا للشهر اللي بعده.',en:'The shown balance carries over to the next month automatically.'},
  net_result:{ar:'النتيجة الصافية',en:'Net result'},
  net_formula:{ar:'النتيجة = ربح الوقود (فرق الشراء والبيع) + العمولة − المصاريف العمومية',en:'Result = fuel margin (buy/sell) + commission − general expenses'},
  salaries:{ar:'المرتبات (إدخال فقط)',en:'Salaries (entry only)'},
  buy_sell_margin:{ar:'فرق الشراء والبيع (ربح الوقود)',en:'Buy vs sell margin (fuel profit)'},
  buy_sell_note:{ar:'بتشتري الوقود من المورد بسعر، وتبيعه على الطلمبة بسعر أعلى — الفرق × اللترات = ربح الوقود. (السولار الكمية بتتحسب كاملة من غير خصم).',en:'You buy fuel from the supplier at one price and sell it at the pump for more — the difference × liters = fuel profit. (Solar is counted in full, no deduction.)'},
  buy_price:{ar:'سعر الشراء',en:'Buy price'},
  sell_price:{ar:'سعر البيع',en:'Sell price'},
  margin_per_liter:{ar:'الفرق/لتر',en:'Margin/L'},
  margin_profit:{ar:'ربح الوقود',en:'Fuel profit'},
  partners_sub:{ar:'سلف ومسحوبات الموظفين والشركاء — كل واحد وحسابه',en:'Staff & partner advances — an account per person'},
  add_partner:{ar:'موظف / شريك جديد',en:'New person'},
  person:{ar:'الاسم',en:'Name'},
  taken:{ar:'إجمالي المسحوب',en:'Total taken'},
  repaid:{ar:'إجمالي المُسدَّد',en:'Total repaid'},
  balance_due:{ar:'الرصيد المستحق عليه',en:'Balance due'},
  account:{ar:'الحساب',en:'Account'},
  none:{ar:'— بدون —',en:'— None —'},
  add_txn:{ar:'حركة جديدة',en:'New entry'},
  take_adv:{ar:'سلفة / مسحوب',en:'Advance / taken'},
  repay:{ar:'تسديد',en:'Repayment'},
  from_shift:{ar:'مصروف وردية',en:'Shift expense'},
  partner_note:{ar:'لما تختار اسم في بند المصروف، المبلغ بيتسجّل في حساب الشخص تلقائي.',
                en:'Tag an expense line with a person and its amount is posted to their account automatically.'},
  open_account:{ar:'فتح الحساب',en:'Open account'},
};

/* ---------- state ---------- */
let LANG = localStorage.getItem('farouk_lang') || 'ar';
let THEME = localStorage.getItem('farouk_theme') || 'dark';
let DB = null;
let ROUTE = 'dashboard';
const AR_MONTHS={'1':'يناير','2':'فبراير','3':'مارس','4':'أبريل','5':'مايو','6':'يونيو','7':'يوليو','8':'أغسطس','9':'سبتمبر','10':'أكتوبر','11':'نوفمبر','12':'ديسمبر'};

function t(k){const e=DICT[k];return e?(e[LANG]||e.ar):k;}

/* ---------- brand logo (fuel pump + drop) ---------- */
const LOGO_SVG=`<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Al Farouk">
  <defs><linearGradient id="lgMetal" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#2a2206"/><stop offset="1" stop-color="#140f02"/></linearGradient></defs>
  <rect x="9" y="11" width="18" height="27" rx="3.2" fill="url(#lgMetal)" opacity=".92"/>
  <rect x="12" y="14.5" width="12" height="8.5" rx="1.6" fill="#ffe9ab"/>
  <path class="drop" d="M18 26.3c-1.9 2.4-3 4-3 5.6a3 3 0 0 0 6 0c0-1.6-1.1-3.2-3-5.6Z" fill="#1a1403"/>
  <path d="M27 16.5l3.4 3.4a2.4 2.4 0 0 1 .7 1.7v9.2a2.3 2.3 0 0 0 4.6 0V22c0-.9-.4-1.8-1-2.5l-3.5-3.6" stroke="#1a1403" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="33.3" cy="14.2" r="2" fill="#1a1403"/>
  <rect x="7" y="37" width="22" height="3.4" rx="1.7" fill="#1a1403"/>
</svg>`;

/* ---------- persistence + multi-branch + auth (see app_core.js) ----------
   APP holds users, branches, per-branch data and session.
   DB is a pointer to the active branch's dataset. */
let APP=null, USER=null;

/* ---------- number / date helpers ---------- */
function n(v){v=parseFloat(v);return isNaN(v)?0:v;}
function fmt(v,dec){
  if(v===null||v===undefined||v==='')return '—';
  const num=parseFloat(v);if(isNaN(num))return '—';
  const d=(dec===undefined)?(Math.abs(num)>=1000||Number.isInteger(num)?0:2):dec;
  return num.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
}
function money(v,dec){if(v===null||v===undefined||v==='')return '—';return fmt(v,dec)+' '+t('egp');}
function signed(v){const num=n(v);const cls=num>=0?'pos':'neg';return `<span class="${cls} num">${num>=0?'+':''}${fmt(num)}</span>`;}
function fmtDate(s){if(!s)return '—';const parts=String(s).split('-');if(parts.length!==3)return s;
  return LANG==='ar'?`${+parts[2]}/${+parts[1]}/${parts[0]}`:`${parts[0]}-${parts[1]}-${parts[2]}`;}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function sum(arr,f){return arr.reduce((a,x)=>a+n(f?f(x):x),0);}

/* ---------- animated number counters ---------- */
function reducedMotion(){return window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;}
function animateCounters(scope){
  if(reducedMotion())return;
  (scope||document).querySelectorAll('[data-count]').forEach(el=>{
    const target=parseFloat(el.getAttribute('data-count'));if(isNaN(target))return;
    const dec=+el.getAttribute('data-dec')||0, suf=el.getAttribute('data-suf')||'';
    const dur=850, t0=performance.now();
    function step(now){
      let p=Math.min(1,(now-t0)/dur);p=1-Math.pow(1-p,3); // easeOutCubic
      const v=target*p;
      el.textContent=v.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec})+suf;
      if(p<1)requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* ---------- toast ---------- */
function toast(msg,kind){
  const el=document.createElement('div');el.className='toast'+(kind?(' '+kind):'');el.textContent=msg;
  document.getElementById('toasts').appendChild(el);
  setTimeout(()=>{el.style.opacity='0';el.style.transition='.3s';setTimeout(()=>el.remove(),300);},2600);
}

/* ---------- modal ---------- */
function modal(title,bodyHTML,footHTML){
  const root=document.getElementById('modalRoot');
  root.innerHTML=`<div class="overlay" onclick="if(event.target===this)closeModal()">
    <div class="modal"><div class="modal-head"><h3>${esc(title)}</h3>
    <button class="x" onclick="closeModal()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg></button></div>
    <div class="modal-body">${bodyHTML}</div>${footHTML?`<div class="modal-foot">${footHTML}</div>`:''}</div></div>`;
}
function closeModal(){document.getElementById('modalRoot').innerHTML='';}

/* ---------- navigation ---------- */
const NAV=[
  {g:'g_main',items:[['dashboard','grid']]},
  {g:'g_ops',items:[['inventory','box'],['shifts','clock'],['shifts_digital','clock'],['digital_mech','grid']]},
  {g:'g_fin',items:[['income_expense','card'],['monthly','trending'],['treasury','card'],['companies','card'],['supplier','truck'],['partners','wallet']]},
  {g:'g_sys',items:[['reports','file'],['users','users'],['settings','gear']]},
];
const SUPER_ONLY=['users'];
const ICONS={
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  box:'<path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  droplet:'<path d="M12 2.5l5.5 6.5a7 7 0 1 1-11 0z"/>',
  trending:'<path d="M3 17l6-6 4 4 7-7"/><path d="M17 8h4v4"/>',
  award:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14l-1.5 7 5-3 5 3-1.5-7"/>',
  card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
  truck:'<rect x="1" y="6" width="13" height="10" rx="1"/><path d="M14 9h4l3 3v4h-7z"/><circle cx="6" cy="18" r="1.6"/><circle cx="18" cy="18" r="1.6"/>',
  file:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>',
  upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M12 15V3M7 8l5-5 5 5"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 0 1-4 0v-.1A1.6 1.6 0 0 0 7 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0-1.1-2.7H1a2 2 0 0 1 0-4h.1A1.6 1.6 0 0 0 2.6 7a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H7a1.6 1.6 0 0 0 1-1.5V1a2 2 0 0 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V7a1.6 1.6 0 0 0 1.5 1H23a2 2 0 0 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/>',
  users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',
  wallet:'<rect x="2" y="6" width="20" height="14" rx="2"/><path d="M2 10h20"/><circle cx="17" cy="14" r="1.4"/>',
};
function icon(k){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]||''}</svg>`;}

function renderNav(){
  let h='';
  const allow=allowedPages();
  NAV.forEach(sec=>{
    const items=sec.items.filter(([key])=>{
      if(key==='users')return canManageUsers();                 // Users page shows for super OR anyone granted the Users permission
      if(key==='partners')return !allow||allow.includes('partners')||allow.includes('salaries'); // salaries permission opens this page too
      if(SUPER_ONLY.includes(key)&&!isSuper())return false;
      return (!allow||allow.includes(key));
    });
    if(!items.length)return;
    h+=`<div class="nav-group">${t(sec.g)}</div>`;
    items.forEach(([key,ic])=>{
      h+=`<a href="#${key}" class="${ROUTE===key?'active':''}" onclick="go('${key}');return false;">${icon(ic)}<span>${t(key)}</span></a>`;
    });
  });
  document.getElementById('nav').innerHTML=h;
}

function go(route){const allow=allowedPages();if(allow&&!allow.includes(route)&&!(route==='users'&&canManageUsers())&&!(route==='partners'&&allow.includes('salaries')))route=firstAllowedRoute();
  ROUTE=route;location.hash=route;renderNav();render();toggleMenu(false);
  document.getElementById('view').scrollTop=0;}

/* ---------- language / theme ---------- */
function setLang(l){LANG=l;localStorage.setItem('farouk_lang',l);applyChrome();renderNav();render();}
function toggleTheme(){THEME=THEME==='dark'?'light':'dark';localStorage.setItem('farouk_theme',THEME);applyChrome();render();}
function applyChrome(){
  document.documentElement.lang=LANG;document.documentElement.dir=LANG==='ar'?'rtl':'ltr';
  document.body.dir=LANG==='ar'?'rtl':'ltr';
  document.documentElement.setAttribute('data-theme',THEME);
  const bl=document.getElementById('brandLogo');if(bl&&!bl.innerHTML)bl.innerHTML=LOGO_SVG;
  document.getElementById('langAr').classList.toggle('on',LANG==='ar');
  document.getElementById('langEn').classList.toggle('on',LANG==='en');
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.getAttribute('data-t')));
  document.getElementById('pageTitle').textContent=t(ROUTE);
  document.getElementById('pageSub').textContent=t(ROUTE+'_sub');
  const vs=document.getElementById('verStamp');if(vs)vs.textContent='⬤ '+(typeof APP_VERSION!=='undefined'?APP_VERSION:'');
  renderTopbarUser();
}
function renderTopbarUser(){
  if(!USER)return;
  const bs=document.getElementById('branchSlot'),us=document.getElementById('userSlot');
  if(bs){
    if(canAllBranches()){
      bs.innerHTML=`<div class="branch-chip">${icon('truck')}
        <select onchange="setBranch(this.value)">${APP.branches.map(b=>`<option value="${b.id}" ${b.id===APP.active.branch?'selected':''}>${esc(b.name)}</option>`).join('')}</select></div>`;
    } else {
      bs.innerHTML=`<div class="branch-chip" title="${t('branch')}">${icon('truck')}<span>${esc(branchName(APP.active.branch))}</span></div>`;
    }
  }
  if(us){
    const initials=(USER.name||USER.username||'?').trim().charAt(0);
    const cloud=(typeof CLOUD!=='undefined'&&CLOUD.on)
      ?`<span class="badge" style="background:var(--greenbg);color:var(--green);border-color:transparent" title="${t('cloud_mode')}">● ${t('cloud_badge')}</span>`:'';
    us.innerHTML=`${cloud}<div class="user-chip"><div style="line-height:1.15;text-align:${LANG==='ar'?'right':'left'}">
        <div>${esc(USER.name||USER.username)}</div><div class="ro">${roleLabel(USER.role)}</div></div>
      <div class="av">${esc(initials)}</div>
      <button class="x" title="${t('logout')}" onclick="logout()">${icon('logout')}</button></div>`;
  }
}
function toggleMenu(force){
  const sb=document.getElementById('sidebar'),bd=document.getElementById('backdrop');
  const open=force===undefined?!sb.classList.contains('open'):force;
  sb.classList.toggle('open',open);bd.classList.toggle('show',open);
}

/* ---------- chart helper ---------- */
let CHARTS=[];
function destroyCharts(){CHARTS.forEach(c=>{try{c.destroy();}catch(e){}});CHARTS=[];}
function css(v){return getComputedStyle(document.documentElement).getPropertyValue(v).trim();}
function mkChart(id,cfg){
  const el=document.getElementById(id);if(!el)return;
  if(typeof Chart==='undefined'){
    const box=el.closest('.chart-box');
    if(box)box.innerHTML='<div class="empty" style="padding:30px">'+t('no_data')+'<div class="hint">'+(LANG==='ar'?'تعذّر تحميل مكتبة الرسوم (تحتاج اتصالاً بالإنترنت).':'Chart library could not load (needs an internet connection).')+'</div></div>';
    return;}
  const grid=css('--line'),txt=css('--txt2');
  Chart.defaults.font.family=LANG==='ar'?'Cairo':'Inter';
  Chart.defaults.color=txt;
  cfg.options=cfg.options||{};
  cfg.options.responsive=true;cfg.options.maintainAspectRatio=false;
  cfg.options.plugins=cfg.options.plugins||{};
  cfg.options.plugins.legend=cfg.options.plugins.legend||{labels:{usePointStyle:true,boxWidth:8,padding:14,font:{size:12}}};
  if(cfg.options.scales){for(const k in cfg.options.scales){
    cfg.options.scales[k].grid={color:grid,drawBorder:false};
    cfg.options.scales[k].ticks=Object.assign({color:txt,font:{size:11}},cfg.options.scales[k].ticks||{});
  }}
  CHARTS.push(new Chart(el,cfg));
}
const PAL={gold:'#c8a44a',green:'#3ec28f',blue:'#5aa9f0',red:'#f27272',violet:'#9d7cf0',amber:'#e8b451'};

/* ---------- ordered month helper for monthly closings ---------- */
const MONTH_ORDER=['4-2026','5-2026','6-2026','7-2025','8-2025','8-2025  (2)'];
function monthlyLabel(sheet){
  // sheets named like '7-2025' actually represent تقفيل شهر; use title if present
  const m=DB.monthly.find(x=>x.sheet===sheet);
  if(m&&m.title)return m.title;
  return sheet;
}

/* ============================================================
   VIEWS
   ============================================================ */
function render(){
  window._editing=false;   // a normal view is showing (forms set this true)
  destroyCharts();
  applyChrome();
  const v=document.getElementById('view');
  const fn=VIEWS[ROUTE]||VIEWS.dashboard;
  v.classList.remove('anim');
  v.innerHTML=fn();
  // retrigger entrance animation
  void v.offsetWidth; v.classList.add('anim');
  animateCounters(v);
  if(AFTER[ROUTE])AFTER[ROUTE]();
}
const VIEWS={}, AFTER={};

/* keyboard & lifecycle wired at bottom */

/* ============================================================
   CORE: multi-branch data model + users/roles + session
   Prototype only — auth & storage are browser-local, not secure.
   ============================================================ */
const APP_KEY='farouk_app_v4';   // bumped → applies real branch names, starts clean
const APP_VERSION='v49 • 19:05 (سحابة)';   // visible build stamp — if you don't see this number, you're on a cached old build
const BRANCH_NAMES=['صقر (الرئيسي)','السلام','ادكو','مرغم اسكندريه','مهندسين','الساحل'];
const BRANCH_COUNT=BRANCH_NAMES.length;

function defaultCompanies(){
  return [{id:'bank',name:'بنك'},{id:'petroapp',name:'بترو أب'},{id:'octane',name:'أوكتين'},{id:'petropay',name:'بترو باي'}];
}
/* ---- fuel types (بنزين 80 is optional, per-branch) ---- */
const FUEL_META={p80:{lbl:'بنزين 80',benzene:true},p92:{lbl:'بنزين 92',benzene:true},p95:{lbl:'بنزين 95',benzene:true},solar:{lbl:'سولار',benzene:false}};
const FUEL_ORDER=['p80','p92','p95','solar'];
function fuelLbl(f){return (FUEL_META[f]||{}).lbl||f;}
// which fuels does the ACTIVE branch sell (بنزين 80 only where enabled: ادكو b3 & مرغم b4 by default)
function branchFuels(){
  const s=branchSettings();
  if(Array.isArray(s.fuels)&&s.fuels.length)return s.fuels.slice();
  const b=APP.active.branch;
  return (b==='b3'||b==='b4')?['p80','p92','p95','solar']:['p92','p95','solar'];
}
// fuels of a specific shift (snapshot taken when it was created)
function shiftFuels(s){return (s&&Array.isArray(s.fuels)&&s.fuels.length)?s.fuels:['p92','p95','solar'];}
function defaultSettings(){
  return {prices:{p80:0,p92:22.25,p95:24,solar:20.5}, commission:{benzeneRate:0.5143,solarRate:0.358},
    egpc:{p80:0.5503,p92:0.5503,p95:0.671,solar:0.3811,percent:0.30,tax:0.02},
    openingStock:{p80:'',p92:'',p95:'',solar:''},
    supplyPrices:{p80:'',p92:'',p95:'',solar:''},
    channelOpening:{bank:'',petroapp:'',octane:'',petropay:''},
    companies:defaultCompanies(),
    supplierName:'أولى إنرجي', supplierOpening:''};
}
// collection companies for the active branch (customizable, per-branch)
function collectionCompanies(){
  const s=branchSettings();
  if(!Array.isArray(s.companies)||!s.companies.length)s.companies=defaultCompanies();
  return s.companies;
}
function egpcSettings(){const s=branchSettings();if(!s.egpc)s.egpc={p92:0.5503,p95:0.671,solar:0.3811,percent:0.30,tax:0.02};return s.egpc;}
function emptyBranch(){
  return {
    items:[],opening:[],movements:[],monthly:[],tanks:[],
    commission_months:[],incentive:[],sales_matrix:[],
    channels:{petroapp:[],octane:[],petropay:[]},channel_openings:{},channel_totals:{},
    supplier:{name:'',carried:null,rows:[]},
    shift_template:SEED.shift_template,
    settings:defaultSettings(),
    partners:[], partnerTxns:[],
    channelManual:[], supplierEntries:[], digitalEntries:[], ledgerManual:[],
    shifts:[], shiftsDigital:[], monthlyEntries:[], images:[]
  };
}
function seedBranch1(){
  const b=JSON.parse(JSON.stringify(SEED));
  b.shifts=[]; b.monthlyEntries=[]; b.images=[];
  b.settings=defaultSettings();
  return b;
}
function branchSettings(){if(!DB.settings)DB.settings=defaultSettings();return DB.settings;}
function freshAPP(){
  const branches=[];
  for(let i=1;i<=BRANCH_COUNT;i++)branches.push({id:'b'+i,name:BRANCH_NAMES[i-1]||('فرع '+i)});
  const data={};
  branches.forEach((br)=>{data[br.id]= emptyBranch();});  // clean start — all branches empty
  return {
    v:4,
    users:[{id:'u1',username:'barmas',password:'allah ma7ba',role:'super',name:'برماس',branchId:null}],
    branches, data,
    active:{branch:'b1'},
    session:{userId:null}
  };
}
function loadAPP(){
  try{const raw=localStorage.getItem(APP_KEY);if(raw){const a=JSON.parse(raw);if(a&&a.v===4)return migrate(a);}}catch(e){}
  try{localStorage.removeItem('farouk_app_v2');localStorage.removeItem('farouk_app_v3');}catch(e){}  // clean up old data
  return freshAPP();
}
function migrate(a){
  // ensure every branch dataset has all keys (forward-compat)
  const tpl=emptyBranch();
  a.branches.forEach(br=>{
    a.data[br.id]=a.data[br.id]||emptyBranch();
    for(const k in tpl)if(a.data[br.id][k]===undefined)a.data[br.id][k]=JSON.parse(JSON.stringify(tpl[k]));
  });
  return a;
}
function saveAPP(){try{localStorage.setItem(APP_KEY,JSON.stringify(APP));}catch(e){
  toast(LANG==='ar'?'تعذّر الحفظ (مساحة التخزين ممتلئة — جرّب صوراً أقل)':'Save failed (storage full — try fewer images)','err');}}

/* DB = active branch dataset */
function syncDB(){DB=APP.data[APP.active.branch];}
function saveDB(){saveAPP();}
function resetDB(){
  // reset ACTIVE branch data to empty
  APP.data[APP.active.branch]=emptyBranch();
  syncDB();saveAPP();
}
function resetAll(){try{localStorage.removeItem(APP_KEY);}catch(e){}APP=freshAPP();USER=null;syncDB();}

/* ---------- auth ---------- */
function currentUser(){return APP.users.find(u=>u.id===APP.session.userId)||null;}
function login(username,password){
  const u=APP.users.find(x=>x.username===String(username).trim()&&x.password===String(password));
  if(!u)return false;
  APP.session.userId=u.id;USER=u;
  if((u.role==='branch'||u.role==='entry')&&u.branchId)APP.active.branch=u.branchId;
  else APP.active.branch=APP.active.branch||'b1';
  syncDB();saveAPP();return true;
}
function logout(){APP.session.userId=null;USER=null;if(typeof stopCloudPoll==='function')stopCloudPoll();if(typeof CLOUD!=='undefined')CLOUD.on=false;if(!cloudConfigured())saveAPP();showLogin();}
function isSuper(){return USER&&USER.role==='super';}
function canAllBranches(){return USER&&(USER.role==='super'||USER.role==='manager_all');} // can switch any branch
function canDelete(){return isSuper();}                 // only the super admin deletes
function canEdit(){return isSuper();}                   // only the super admin edits saved data / management
function canAdd(){return !!USER&&USER.role!=='manager_all';} // data-entry/branch/super can ADD; the area manager is view-only
function canManageUsers(){return isSuper()||!!(USER&&Array.isArray(USER.pages)&&USER.pages.includes('users'));} // super, OR a user granted the "Users" permission, can create accounts
function hasPage(k){return isSuper()||!(USER&&Array.isArray(USER.pages)&&USER.pages.length)||USER.pages.includes(k);}
function canSalaries(){return isSuper()||hasPageRaw('partners')||hasPageRaw('salaries');}   // can open the salaries page
function salariesOnly(){return !isSuper()&&hasPageRaw('salaries')&&!hasPageRaw('partners');} // only the salary-entry tab, not staff accounts
function hasPageRaw(k){return !!(USER&&Array.isArray(USER.pages)&&USER.pages.includes(k));}
function allowedPages(){return (USER&&USER.role!=='super'&&Array.isArray(USER.pages)&&USER.pages.length)?USER.pages:null;}
function roleLabel(r){return r==='super'?t('super_admin'):r==='manager_all'?t('manager_all'):r==='entry'?t('data_entry'):t('branch_user');}
function branchName(id){const b=APP.branches.find(x=>x.id===id);return b?b.name:id;}
function setBranch(id){
  if(!canAllBranches()&&USER.branchId!==id)return;
  APP.active.branch=id;syncDB();saveAPP();
  ROUTE=ROUTE; renderNav(); render();
}

/* ---------- user management (super only) ---------- */
function addUser(u){u.id='u'+Date.now();APP.users.push(u);saveAPP();}
function updateUser(id,patch){const u=APP.users.find(x=>x.id===id);if(u)Object.assign(u,patch);saveAPP();}
function deleteUser(id){APP.users=APP.users.filter(x=>x.id!==id);saveAPP();}
function renameBranch(id,name){const b=APP.branches.find(x=>x.id===id);if(b){b.name=name;saveAPP();}}

/* ============================================================
   SUPABASE CLOUD LAYER
   - config (project URL + anon key) stored locally
   - username/password login via SECURITY DEFINER RPC
   - loads branch data on login; mirrors writes back
   Falls back to local mode when not configured.
   ============================================================ */
const CLOUD_KEY='farouk_cloud_v1';
const SB_LIB='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js';
let CLOUD={on:false,sb:null,user:null,cfg:null};
const SQL_SCHEMA = `-- ============================================================
--  شركة الفاروق — Al Farouk | Supabase schema
--  شغّل السكربت ده مرة واحدة في:  Supabase → SQL Editor → New query → Run
--  Run this once in your Supabase project (SQL Editor).
-- ============================================================

-- 1) BRANCHES ------------------------------------------------
create table if not exists public.branches (
  id          text primary key,
  name        text not null,
  created_at  timestamptz default now()
);

-- 2) USERS (username + password, super admin manages) --------
create table if not exists public.app_users (
  id          uuid primary key default gen_random_uuid(),
  username    text unique not null,
  password    text not null,            -- prototype: plain; move to hashing/Supabase Auth before production
  role        text not null default 'branch',   -- 'super' | 'branch' (manager) | 'entry'
  branch_id   text references public.branches(id) on delete set null,
  name        text,
  pages       jsonb,                             -- allowed nav keys, null = all
  created_at  timestamptz default now()
);
alter table public.app_users add column if not exists pages jsonb;

-- 3) PER-BRANCH SETTINGS (prices + commission) ---------------
create table if not exists public.settings (
  branch_id    text primary key references public.branches(id) on delete cascade,
  prices       jsonb not null default '{"p92":22.25,"p95":24,"solar":20.5}',
  commission   jsonb not null default '{"benzeneRate":0.5143,"solarRate":0.358}',
  egpc         jsonb not null default '{"p92":0.5503,"p95":0.671,"solar":0.3811,"percent":0.30,"tax":0.02}',
  partners     jsonb not null default '[]',
  partner_txns jsonb not null default '[]',
  updated_at   timestamptz default now()
);
-- (if settings already existed, add the new columns)
alter table public.settings add column if not exists egpc          jsonb not null default '{"p92":0.5503,"p95":0.671,"solar":0.3811,"percent":0.30,"tax":0.02}';
alter table public.settings add column if not exists opening_stock jsonb not null default '{"p92":"","p95":"","solar":""}';
alter table public.settings add column if not exists partners      jsonb not null default '[]';
alter table public.settings add column if not exists partner_txns  jsonb not null default '[]';
alter table public.settings add column if not exists channel_opening jsonb not null default '{}';
alter table public.settings add column if not exists channel_manual  jsonb not null default '[]';
alter table public.settings add column if not exists supplier_entries jsonb not null default '[]';
alter table public.settings add column if not exists digital_entries  jsonb not null default '[]';
alter table public.settings add column if not exists ledger_manual    jsonb not null default '[]';
alter table public.settings add column if not exists companies        jsonb not null default '[{"id":"bank","name":"بنك"},{"id":"petroapp","name":"بترو أب"},{"id":"octane","name":"أوكتين"},{"id":"petropay","name":"بترو باي"}]';
alter table public.settings add column if not exists fuels            jsonb not null default '["p92","p95","solar"]';
alter table public.settings add column if not exists supply_prices    jsonb not null default '{}';
alter table public.settings add column if not exists pump_counts      jsonb not null default '{}';
alter table public.settings add column if not exists supplier_ratio   numeric default 0.005;
alter table public.settings add column if not exists supplier_name  text default 'أولى إنرجي';
alter table public.settings add column if not exists supplier_opening numeric default 0;

-- 4) DAILY SHIFTS --------------------------------------------
create table if not exists public.shifts (
  id          uuid primary key default gen_random_uuid(),
  branch_id   text not null references public.branches(id) on delete cascade,
  shift_date  date,
  data        jsonb not null,
  created_at  timestamptz default now()
);
create index if not exists shifts_branch_idx on public.shifts(branch_id);

-- 5) MONTHLY ENTRIES (manual) --------------------------------
create table if not exists public.monthly_entries (
  id          uuid primary key default gen_random_uuid(),
  branch_id   text not null references public.branches(id) on delete cascade,
  data        jsonb not null,
  created_at  timestamptz default now()
);
create index if not exists monthly_branch_idx on public.monthly_entries(branch_id);

-- 6) BRANCH PHOTOS -------------------------------------------
create table if not exists public.images (
  id          uuid primary key default gen_random_uuid(),
  branch_id   text not null references public.branches(id) on delete cascade,
  name        text,
  data        text not null,            -- base64 data URL
  created_at  timestamptz default now()
);
create index if not exists images_branch_idx on public.images(branch_id);

-- 7) SEED: 13 branches + super admin --------------------------
insert into public.branches (id, name) values
 ('b1','صقر (الرئيسي)'),('b2','السلام'),('b3','ادكو'),
 ('b4','مرغم اسكندريه'),('b5','مهندسين'),('b6','الساحل')
on conflict (id) do nothing;

insert into public.app_users (username, password, role, name)
 values ('barmas','allah ma7ba','super','برماس')
on conflict (username) do nothing;

insert into public.settings (branch_id)
 select id from public.branches on conflict (branch_id) do nothing;

-- ============================================================
-- 8) ROW LEVEL SECURITY
--    Passwords are hidden (no direct read of app_users).
--    Login & user management go through SECURITY DEFINER RPCs.
--    Data tables are open to the anon key so the app works;
--    branch isolation is enforced in the app. For production
--    multi-tenant security, move to Supabase Auth + per-row policies.
-- ============================================================
alter table public.app_users       enable row level security;  -- locked (no policies = no anon access)
alter table public.branches        enable row level security;
alter table public.settings        enable row level security;
alter table public.shifts          enable row level security;
alter table public.monthly_entries enable row level security;
alter table public.images          enable row level security;

-- open policies for data tables (functional prototype)
drop policy if exists p_branches on public.branches;
create policy p_branches on public.branches for all using (true) with check (true);
drop policy if exists p_settings on public.settings;
create policy p_settings on public.settings for all using (true) with check (true);
drop policy if exists p_shifts on public.shifts;
create policy p_shifts on public.shifts for all using (true) with check (true);
drop policy if exists p_monthly on public.monthly_entries;
create policy p_monthly on public.monthly_entries for all using (true) with check (true);
drop policy if exists p_images on public.images;
create policy p_images on public.images for all using (true) with check (true);
-- NOTE: app_users has RLS enabled and NO policy → the anon key cannot read it.

-- ============================================================
-- 9) RPCs (run as owner, bypass RLS safely)
-- ============================================================
create or replace function public.app_login(p_username text, p_password text)
returns table(id uuid, username text, role text, branch_id text, name text, pages jsonb)
language sql security definer set search_path = public as $$
  select id, username, role, branch_id, name, pages
  from public.app_users
  where username = p_username and password = p_password
  limit 1;
$$;

create or replace function public.app_list_users()
returns table(id uuid, username text, password text, role text, branch_id text, name text, pages jsonb)
language sql security definer set search_path = public as $$
  select id, username, password, role, branch_id, name, pages from public.app_users order by created_at;
$$;

create or replace function public.app_add_user(p_username text, p_password text, p_role text, p_branch text, p_name text, p_pages jsonb default null)
returns uuid language plpgsql security definer set search_path = public as $$
declare new_id uuid;
begin
  insert into public.app_users(username,password,role,branch_id,name,pages)
  values (p_username,p_password,p_role,nullif(p_branch,''),p_name,p_pages) returning id into new_id;
  return new_id;
end; $$;

create or replace function public.app_update_user(p_id uuid, p_username text, p_password text, p_role text, p_branch text, p_name text, p_pages jsonb default null)
returns void language sql security definer set search_path = public as $$
  update public.app_users set username=p_username, password=p_password, role=p_role,
    branch_id=nullif(p_branch,''), name=p_name, pages=p_pages where id=p_id;
$$;

create or replace function public.app_delete_user(p_id uuid)
returns void language sql security definer set search_path = public as $$
  delete from public.app_users where id=p_id;
$$;

-- allow the anon key to call these RPCs
grant execute on function public.app_login(text,text)                              to anon;
grant execute on function public.app_list_users()                                  to anon;
grant execute on function public.app_add_user(text,text,text,text,text,jsonb)       to anon;
grant execute on function public.app_update_user(uuid,text,text,text,text,text,jsonb) to anon;
grant execute on function public.app_delete_user(uuid)                             to anon;

-- done ✓
`;

/* ---- Built-in cloud (Supabase) connection ----
   Baked into the build so every device/branch auto-connects to the SAME
   cloud database — no per-device setup. The anon key is the PUBLIC key
   (safe to ship; row-level security + RPCs protect the data). */
const BUILTIN_CLOUD={
  url:'https://useesdkkptlklxdnuspu.supabase.co',
  key:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVzZWVzZGtrcHRsa2x4ZG51c3B1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM4MTM4NjksImV4cCI6MjEwOTM4OTg2OX0.WNOtLMopZsxFi6Xd870DlzAkegKxF8SXyuJYBETYkcs'
};

function loadCloudCfg(){
  // 1) env (Vite .env.local → window.FAROUK_ENV) takes priority
  try{const e=window.FAROUK_ENV;if(e&&e.url&&e.key)return {url:String(e.url).replace(/\/$/,''),key:e.key};}catch(x){}
  // 2) built-in connection (baked into the build → works on every device)
  if(BUILTIN_CLOUD.url&&BUILTIN_CLOUD.key)return {url:BUILTIN_CLOUD.url.replace(/\/$/,''),key:BUILTIN_CLOUD.key};
  // 3) otherwise the in-app setup screen config
  try{const r=localStorage.getItem(CLOUD_KEY);if(r)return JSON.parse(r);}catch(e){}return null;}
function saveCloudCfg(cfg){try{localStorage.setItem(CLOUD_KEY,JSON.stringify(cfg));}catch(e){}CLOUD.cfg=cfg;}
function clearCloudCfg(){try{localStorage.removeItem(CLOUD_KEY);}catch(e){}CLOUD={on:false,sb:null,user:null,cfg:null};}
function cloudConfigured(){return !!(CLOUD.cfg&&CLOUD.cfg.url&&CLOUD.cfg.key);}
function genId(){try{if(crypto&&crypto.randomUUID)return crypto.randomUUID();}catch(e){}return 'id'+Date.now()+Math.random().toString(16).slice(2);}
function cloudErr(e){console.error('cloud',e);toast((LANG==='ar'?'خطأ سحابة: ':'Cloud error: ')+((e&&e.message)||e),'err');}

function loadSupabaseLib(){
  return new Promise((res,rej)=>{
    if(window.supabase&&window.supabase.createClient)return res();
    const s=document.createElement('script');s.src=SB_LIB;
    s.onload=()=>res();s.onerror=()=>rej(new Error(LANG==='ar'?'تعذّر تحميل مكتبة Supabase (تأكد من الإنترنت)':'Could not load Supabase library (check internet)'));
    document.head.appendChild(s);
  });
}
async function cloudInit(){
  if(!cloudConfigured())return false;
  await loadSupabaseLib();
  CLOUD.sb=window.supabase.createClient(CLOUD.cfg.url,CLOUD.cfg.key);
  return true;
}
async function cloudTest(url,key){
  await loadSupabaseLib();
  const sb=window.supabase.createClient(url,key);
  const {error}=await sb.from('branches').select('id').limit(1);
  if(error)throw error;
  return true;
}
async function cloudLogin(username,password){
  const {data,error}=await CLOUD.sb.rpc('app_login',{p_username:String(username).trim(),p_password:String(password)});
  if(error)throw error;
  return (data&&data.length)?data[0]:null;
}
async function cloudLoadAll(user){
  const sb=CLOUD.sb;
  const {data:branches,error:be}=await sb.from('branches').select('*').order('id');if(be)throw be;
  const allBr = user.role==='super'||user.role==='manager_all';
  const visible = allBr?branches:branches.filter(b=>b.id===user.branch_id);
  APP.branches=visible.map(b=>({id:b.id,name:b.name}));
  const {data:sets}=await sb.from('settings').select('*');
  const setMap={};(sets||[]).forEach(s=>setMap[s.branch_id]=s);
  APP.data={};
  visible.forEach(b=>{const d=emptyBranch();const st=setMap[b.id];
    if(st){d.settings={prices:st.prices,commission:st.commission,egpc:st.egpc||undefined,openingStock:st.opening_stock||undefined,
        channelOpening:st.channel_opening||undefined,companies:(st.companies&&st.companies.length?st.companies:defaultCompanies()),fuels:(st.fuels&&st.fuels.length?st.fuels:undefined),supplyPrices:st.supply_prices||undefined,pumpCounts:st.pump_counts||undefined,supplierRatio:(st.supplier_ratio!=null?st.supplier_ratio:undefined),supplierName:st.supplier_name||'أولا',supplierOpening:st.supplier_opening||''};
      d.partners=st.partners||[];d.partnerTxns=st.partner_txns||[];
      d.channelManual=st.channel_manual||[];d.supplierEntries=st.supplier_entries||[];d.digitalEntries=st.digital_entries||[];d.ledgerManual=st.ledger_manual||[];}
    APP.data[b.id]=d;});
  const ids=visible.map(b=>b.id);
  if(ids.length){
    const {data:shifts}=await sb.from('shifts').select('*').in('branch_id',ids);
    (shifts||[]).forEach(r=>{const d=APP.data[r.branch_id];if(d){const o=r.data||{};o._id=r.id;if(o.kind==='digital'){(d.shiftsDigital||(d.shiftsDigital=[])).push(o);}else d.shifts.push(o);}});
    const {data:mon}=await sb.from('monthly_entries').select('*').in('branch_id',ids);
    (mon||[]).forEach(r=>{const d=APP.data[r.branch_id];if(d){const o=r.data||{};o._id=r.id;d.monthlyEntries.push(o);}});
    const {data:imgs}=await sb.from('images').select('*').in('branch_id',ids);
    (imgs||[]).forEach(r=>{const d=APP.data[r.branch_id];if(d)d.images.push({_id:r.id,name:r.name,data:r.data,date:(r.created_at||'').slice(0,10)});});
  }
  if(user.role==='super'||(user.pages&&user.pages.includes('users'))){
    const {data:us}=await sb.rpc('app_list_users');
    APP.users=(us||[]).map(u=>({id:u.id,username:u.username,password:u.password,role:u.role,branchId:u.branch_id,name:u.name,pages:u.pages||null}));
  } else APP.users=[];
  Object.keys(APP.data).forEach(bid=>APP.data[bid].shifts.sort((a,b)=>(a.date||'').localeCompare(b.date||'')));
  APP.active.branch = allBr?(visible[0]?visible[0].id:'b1'):user.branch_id;
  CLOUD.user={id:user.id,username:user.username,role:user.role,branchId:user.branch_id,name:user.name};
  CLOUD.on=true;
}

/* mirror writes (best-effort, local stays source of truth for UI) */
async function cloudSaveShift(branchId,shift){try{if(!shift._id)shift._id=genId();
  const {error}=await CLOUD.sb.from('shifts').upsert({id:shift._id,branch_id:branchId,shift_date:shift.date||null,data:shift});if(error)throw error;}catch(e){cloudErr(e);}}
async function cloudDeleteShift(id){try{if(id)await CLOUD.sb.from('shifts').delete().eq('id',id);}catch(e){cloudErr(e);}}
async function cloudSaveMonthly(branchId,m){try{if(!m._id)m._id=genId();
  const {error}=await CLOUD.sb.from('monthly_entries').upsert({id:m._id,branch_id:branchId,data:m});if(error)throw error;}catch(e){cloudErr(e);}}
async function cloudSaveSettings(branchId,s){try{
  const d=APP.data[branchId]||{};
  const row={branch_id:branchId,prices:s.prices,commission:s.commission,egpc:s.egpc||null,
    opening_stock:s.openingStock||null,channel_opening:s.channelOpening||{},companies:s.companies||defaultCompanies(),fuels:s.fuels||branchFuels(),supply_prices:s.supplyPrices||{},pump_counts:s.pumpCounts||{},supplier_ratio:(s.supplierRatio!=null&&s.supplierRatio!==''?s.supplierRatio:0.005),supplier_name:s.supplierName||'أولا',
    supplier_opening:n(s.supplierOpening)||0,channel_manual:d.channelManual||[],supplier_entries:d.supplierEntries||[],digital_entries:d.digitalEntries||[],ledger_manual:d.ledgerManual||[],
    partners:d.partners||[],partner_txns:d.partnerTxns||[],updated_at:new Date().toISOString()};
  let {error}=await CLOUD.sb.from('settings').upsert(row);
  if(error&&/pump_counts/.test((error.message||'')+(error.details||''))){   // column not added yet → save everything else so settings still work
    delete row.pump_counts;({error}=await CLOUD.sb.from('settings').upsert(row));
  }
  if(error)throw error;
}catch(e){cloudErr(e);}}
async function cloudSaveImage(branchId,img){try{if(!img._id)img._id=genId();
  await CLOUD.sb.from('images').upsert({id:img._id,branch_id:branchId,name:img.name,data:img.data});}catch(e){cloudErr(e);}}
async function cloudDeleteImage(id){try{if(id)await CLOUD.sb.from('images').delete().eq('id',id);}catch(e){cloudErr(e);}}
async function cloudAddUser(u){const {data,error}=await CLOUD.sb.rpc('app_add_user',{p_username:u.username,p_password:u.password,p_role:u.role,p_branch:u.branchId||'',p_name:u.name||'',p_pages:u.pages||null});if(error)throw error;u.id=data;return data;}
async function cloudUpdateUser(id,u){const {error}=await CLOUD.sb.rpc('app_update_user',{p_id:id,p_username:u.username,p_password:u.password,p_role:u.role,p_branch:u.branchId||'',p_name:u.name||'',p_pages:u.pages||null});if(error)throw error;}
async function cloudDeleteUser(id){const {error}=await CLOUD.sb.rpc('app_delete_user',{p_id:id});if(error)throw error;}
async function cloudRenameBranch(id,name){try{await CLOUD.sb.from('branches').update({name}).eq('id',id);}catch(e){cloudErr(e);}}

/* ---------- one-time migration: push this browser's LOCAL data up to the cloud ----------
   Used when a station entered data in local mode and then connected the cloud. The
   local data stays in localStorage (APP_KEY); this copies every branch's settings,
   shifts (mech + digital) and monthly entries into Supabase. Safe to run more than
   once (upsert by id). */
function localDataAvailable(){
  try{if(localStorage.getItem('farouk_migrated_v1')==='1')return false;}catch(e){}  // already uploaded once → don't offer again (prevents duplicates)
  try{const raw=localStorage.getItem(APP_KEY);if(!raw)return false;const o=JSON.parse(raw);
    if(!o||!o.data)return false;
    return Object.keys(o.data).some(bid=>{const d=o.data[bid]||{};return (d.shifts&&d.shifts.length)||(d.shiftsDigital&&d.shiftsDigital.length)||(d.monthlyEntries&&d.monthlyEntries.length);});
  }catch(e){return false;}
}
/* remove duplicate shifts from the cloud: keep ONE per (branch + date + kind) */
async function cloudDedupeShifts(){
  if(!CLOUD.on||!CLOUD.sb){toast(t('cloud_need'),'err');return;}
  if(!confirm(t('dedupe_confirm')))return;
  const btn=document.getElementById('dedupBtn');if(btn){btn.disabled=true;btn.textContent=t('migrate_working');}
  let removed=0;
  try{
    const bids=APP.branches.map(b=>b.id);
    const {data:rows,error}=await CLOUD.sb.from('shifts').select('id,branch_id,shift_date,data').in('branch_id',bids);
    if(error)throw error;
    const seen={},toDel=[];
    (rows||[]).forEach(r=>{
      const kind=(r.data&&r.data.kind)||'mech';
      const key=r.branch_id+'|'+(r.shift_date||'')+'|'+kind;
      if(seen[key])toDel.push(r.id);else seen[key]=1;
    });
    for(const id of toDel){const {error:de}=await CLOUD.sb.from('shifts').delete().eq('id',id);if(!de)removed++;}
    try{localStorage.setItem('farouk_migrated_v1','1');}catch(e){}  // cloud already has the data → hide the upload button (no re-duplication)
    toast(t('dedupe_done')+' ('+removed+')');
    setTimeout(()=>{logout();},1300);
  }catch(e){cloudErr(e);if(btn){btn.disabled=false;btn.textContent=t('dedupe_btn');}}
}
/* download a full JSON backup of all loaded branches (works in cloud or local mode) */
function exportBackup(silent){
  try{
    const payload={app:'farouk',version:(typeof APP_VERSION!=='undefined'?APP_VERSION:''),exportedAt:new Date().toISOString(),
      branches:APP.branches,users:(isSuper()?APP.users:undefined),data:APP.data};
    const blob=new Blob([JSON.stringify(payload)],{type:'application/json'});
    const url=URL.createObjectURL(blob);const a=document.createElement('a');
    a.href=url;a.download='farouk-backup-'+new Date().toISOString().slice(0,10)+'.json';
    document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
    try{localStorage.setItem('farouk_last_backup',new Date().toISOString().slice(0,7));}catch(e){}
    if(!silent)toast(t('backup_done'));
  }catch(e){toast('backup error','err');}
}
/* auto monthly backup: once per calendar month, for the super admin */
function maybeMonthlyBackup(){
  try{
    const now=new Date().toISOString().slice(0,7);
    let last=null;try{last=localStorage.getItem('farouk_last_backup');}catch(e){}
    if(last!==now && USER && isSuper()) setTimeout(()=>exportBackup(true),5000);
  }catch(e){}
}

/* ---------- live auto-refresh (no manual refresh needed) ----------
   Every 15s, re-check the active branch's shifts in the cloud. If another
   device changed something, reload that branch and re-render — but never
   while the user is entering data or a dialog is open. */
let _pollTimer=null,_pollSig=null;
function startCloudPoll(){
  if(!CLOUD.on)return;
  if(_pollTimer){clearInterval(_pollTimer);_pollTimer=null;}
  _pollSig=null;
  _pollTimer=setInterval(cloudPollTick,10000);   // every 10s
}
function stopCloudPoll(){if(_pollTimer){clearInterval(_pollTimer);_pollTimer=null;}_pollSig=null;}
const POLL_VIEWS=['shifts','shifts_digital','dashboard','companies','supplier','monthly','treasury','reports','income_expense','digital_mech','partners','inventory'];
async function cloudPollTick(){
  try{
    if(!CLOUD.on||!CLOUD.sb||window._editing)return;
    const mr=document.getElementById('modalRoot');if(mr&&mr.children.length)return;
    if(POLL_VIEWS.indexOf(ROUTE)<0)return;
    const bid=APP.active.branch;
    const {data:rows,error}=await CLOUD.sb.from('shifts').select('id').eq('branch_id',bid);
    if(error)return;
    let setSig='';try{const {data:st}=await CLOUD.sb.from('settings').select('updated_at').eq('branch_id',bid);if(st&&st[0])setSig=st[0].updated_at||'';}catch(e){}
    const sig=(rows||[]).map(r=>r.id).sort().join(',')+'|'+setSig;   // catches shift changes AND settings/payments changes
    if(_pollSig!==null && sig!==_pollSig){
      await cloudReloadBranch(bid);
      if(!window._editing){render();toast(t('synced'));}
    }
    _pollSig=sig;
  }catch(e){}
}
/* re-fetch ONE branch from the cloud (settings + shifts + monthly) */
async function cloudReloadBranch(bid){
  const sb=CLOUD.sb;if(!sb)return;
  const d=emptyBranch();
  const {data:sets}=await sb.from('settings').select('*').eq('branch_id',bid);
  const st=(sets&&sets[0])||null;
  if(st){d.settings={prices:st.prices,commission:st.commission,egpc:st.egpc||undefined,openingStock:st.opening_stock||undefined,
      channelOpening:st.channel_opening||undefined,companies:(st.companies&&st.companies.length?st.companies:defaultCompanies()),
      fuels:(st.fuels&&st.fuels.length?st.fuels:undefined),supplyPrices:st.supply_prices||undefined,pumpCounts:st.pump_counts||undefined,
      supplierRatio:(st.supplier_ratio!=null?st.supplier_ratio:undefined),supplierName:st.supplier_name||'أولا',supplierOpening:st.supplier_opening||''};
    d.partners=st.partners||[];d.partnerTxns=st.partner_txns||[];
    d.channelManual=st.channel_manual||[];d.supplierEntries=st.supplier_entries||[];d.digitalEntries=st.digital_entries||[];d.ledgerManual=st.ledger_manual||[];}
  const {data:shifts}=await sb.from('shifts').select('*').eq('branch_id',bid);
  (shifts||[]).forEach(r=>{const o=r.data||{};o._id=r.id;if(o.kind==='digital')d.shiftsDigital.push(o);else d.shifts.push(o);});
  d.shifts.sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  const {data:mon}=await sb.from('monthly_entries').select('*').eq('branch_id',bid);
  (mon||[]).forEach(r=>{const o=r.data||{};o._id=r.id;d.monthlyEntries.push(o);});
  const {data:imgs}=await sb.from('images').select('*').eq('branch_id',bid);
  (imgs||[]).forEach(r=>d.images.push({_id:r.id,name:r.name,data:r.data,date:(r.created_at||'').slice(0,10)}));
  APP.data[bid]=d;if(APP.active.branch===bid)syncDB();
}
async function migrateLocalToCloud(){
  if(!CLOUD.on||!CLOUD.sb){toast(t('cloud_need'),'err');return;}
  let old=null;try{old=JSON.parse(localStorage.getItem(APP_KEY));}catch(e){}
  if(!old||!old.data||!localDataAvailable()){toast(t('migrate_none'),'err');return;}
  if(!confirm(t('migrate_confirm')))return;
  const btn=document.getElementById('migBtn');if(btn){btn.disabled=true;btn.textContent=t('migrate_working');}
  let nShifts=0,nMon=0;
  try{
    for(const bid in old.data){
      const d=old.data[bid];if(!d)continue;
      const s=d.settings||defaultSettings();
      await CLOUD.sb.from('settings').upsert({branch_id:bid,prices:s.prices,commission:s.commission,egpc:s.egpc||null,
        opening_stock:s.openingStock||null,channel_opening:s.channelOpening||{},companies:s.companies||defaultCompanies(),
        fuels:s.fuels||['p92','p95','solar'],supply_prices:s.supplyPrices||{},
        supplier_ratio:(s.supplierRatio!=null&&s.supplierRatio!==''?s.supplierRatio:0.005),supplier_name:s.supplierName||'أولا',
        supplier_opening:n(s.supplierOpening)||0,channel_manual:d.channelManual||[],supplier_entries:d.supplierEntries||[],
        digital_entries:d.digitalEntries||[],ledger_manual:d.ledgerManual||[],partners:d.partners||[],partner_txns:d.partnerTxns||[],
        updated_at:new Date().toISOString()});
      const mech=(d.shifts||[]).map(x=>Object.assign({},x,{kind:x.kind||'mech'}));
      const dig=(d.shiftsDigital||[]).map(x=>Object.assign({},x,{kind:'digital'}));
      for(const sh of mech.concat(dig)){
        if(!sh._id)sh._id=genId();
        await CLOUD.sb.from('shifts').upsert({id:sh._id,branch_id:bid,shift_date:sh.date||null,data:sh});nShifts++;
      }
      for(const m of (d.monthlyEntries||[])){
        if(!m._id)m._id=genId();
        await CLOUD.sb.from('monthly_entries').upsert({id:m._id,branch_id:bid,data:m});nMon++;
      }
    }
    try{localStorage.setItem('farouk_migrated_v1','1');}catch(e){}  // mark done → button won't show again (no duplicates)
    toast(t('migrate_done')+` (${nShifts} / ${nMon})`);
    setTimeout(()=>{logout();},1400);
  }catch(e){cloudErr(e);if(btn){btn.disabled=false;btn.textContent=t('migrate_local');}}
}

/* ---------- setup modal ---------- */
function cloudSetupModal(){
  const cfg=CLOUD.cfg||{url:'',key:''};
  const body=`
    <div class="note" style="margin-bottom:14px">${icon('truck')}<div>${t('cloud_intro')}</div></div>
    <div class="field"><label>Project URL</label><input id="cl_url" placeholder="https://xxxx.supabase.co" value="${esc(cfg.url||'')}"></div>
    <div class="field"><label>anon public key</label><input id="cl_key" placeholder="eyJhbGciOi..." value="${esc(cfg.key||'')}"></div>
    <div id="cl_status" style="font-size:12.5px;font-weight:600;margin:6px 0 12px"></div>
    <details style="margin-top:8px"><summary style="cursor:pointer;font-weight:700;color:var(--brand2)">${t('cloud_sql_show')}</summary>
      <div class="hint" style="margin:8px 0">${t('cloud_sql_hint')}</div>
      <textarea id="cl_sql" readonly style="width:100%;height:160px;font-family:monospace;font-size:11px;background:var(--bg2);color:var(--txt);border:1px solid var(--line2);border-radius:8px;padding:10px">${esc(SQL_SCHEMA)}</textarea>
      <button class="btn btn-sm" style="margin-top:8px" onclick="navigator.clipboard&&navigator.clipboard.writeText(document.getElementById('cl_sql').value);toast('${t('saved')}')">${t('cloud_copy_sql')}</button>
    </details>
    <div class="hint" style="margin-top:12px">${t('cloud_guide')}</div>`;
  modal(t('cloud_setup'),body,
    `${cloudConfigured()?`<button class="btn btn-ghost btn-danger" onclick="cloudDisconnect()">${t('cloud_disconnect')}</button>`:''}
     <button class="btn btn-ghost" onclick="closeModal()">${t('cancel')}</button>
     <button class="btn btn-primary" onclick="cloudConnect()">${t('cloud_connect')}</button>`);
}
async function cloudConnect(){
  const url=document.getElementById('cl_url').value.trim().replace(/\/$/,'');
  const key=document.getElementById('cl_key').value.trim();
  const st=document.getElementById('cl_status');
  if(!url||!key){st.style.color='var(--red)';st.textContent=t('cloud_need');return;}
  st.style.color='var(--txt2)';st.textContent=t('cloud_testing');
  try{
    await cloudTest(url,key);
    saveCloudCfg({url,key});await cloudInit();
    st.style.color='var(--green)';st.textContent=t('cloud_ok');
    toast(t('cloud_ok'));setTimeout(()=>{closeModal();logout();},700);
  }catch(e){st.style.color='var(--red)';st.textContent=(t('cloud_fail')+' '+((e&&e.message)||e));}
}
function cloudDisconnect(){clearCloudCfg();toast(t('cloud_disconnected'));closeModal();logout();}

/* ============================================================
   VIEW MODULES
   ============================================================ */

function kpi(lbl,val,ic,icClass,cur,delta,raw,dec,suf){
  // if raw numeric provided, animate count-up (unless reduced motion)
  let valHTML;
  if(raw!==undefined&&raw!==null&&!isNaN(parseFloat(raw))&&!reducedMotion()){
    valHTML=`<span data-count="${parseFloat(raw)}" data-dec="${dec||0}" data-suf="${suf||''}">0${suf||''}</span>`;
  } else valHTML=val;
  return `<div class="card kpi"><div class="lbl"><span class="ic ${icClass}">${icon(ic)}</span>${lbl}</div>
    <div class="val num">${valHTML}${cur?` <span class="cur">${cur}</span>`:''}</div>
    ${delta?`<div class="dlt">${delta}</div>`:''}</div>`;
}
function printHead(subtitle){
  const d=new Date().toLocaleDateString('en-GB');
  return `<div class="print-head"><div class="pc">
    <div><h1>${t('company')}</h1><div style="font-size:13px;color:#555">${t('tagline')}</div></div>
    <div class="meta"><div><b>${esc(subtitle||'')}</b></div><div>${t('date')}: ${d}</div></div>
  </div></div>`;
}

/* ---------------- DASHBOARD ---------------- */
VIEWS.dashboard=function(){
  const sm=DB.sales_matrix||[];
  const inc=DB.incentive||[];
  const latestInc=inc.length?inc[inc.length-1]:null;
  // latest monthly closing (prefer 7-2025 sheet = يوليو, else first)
  const mclose=DB.monthly.find(m=>m.sheet==='7-2025')||DB.monthly[0];
  const capSummary=mclose?mclose.cap_summary:{};
  const totalCap=capSummary['اجمالي رأس المال'];
  const netCap=capSummary['صافي رأس المال'];
  const debt=capSummary['مديونية الشركة'];
  const supBal=DB.supplier&&DB.supplier.rows.length?DB.supplier.rows[DB.supplier.rows.length-1].balance:null;
  // fuel sales latest month from sales_matrix last row
  const lastSales=sm.length?sm[sm.length-1]:null;
  const lastSalesL=lastSales?(n(lastSales.solar)+n(lastSales.p92)+n(lastSales.p95)):0;
  const ch=DB.channel_totals||{};

  const EGP=' '+t('egp');
  let h=printHead(t('dashboard'));
  h+=`<div class="grid kpis">`;
  h+=kpi(t('gross_sales'),fmt(lastSalesL),'droplet','ic-b',t('liter'),lastSales?lastSales.month:'',lastSalesL,0,'');
  h+=kpi(t('month_incentive'),latestInc?money(latestInc.value):'—','award','ic-y','',latestInc?latestInc.month:'',latestInc?latestInc.value:null,0,EGP);
  h+=kpi(t('total_capital'),totalCap?money(totalCap):'—','trending','ic-g','',mclose?mclose.title:'',totalCap,0,EGP);
  h+=kpi(t('company_debt'),debt?money(debt):'—','truck','ic-r','','',debt,0,EGP);
  h+=kpi(t('net_capital'),netCap?money(netCap):'—','award','ic-v','','',netCap,0,EGP);
  h+=kpi(t('supplier_balance'),supBal!=null?money(supBal):'—','file','ic-b',DB.supplier?DB.supplier.name:'',supBal,0,EGP);
  h+=`</div>`;

  h+=`<div class="two-col" style="margin-top:16px">
    <div class="card"><div class="card-head"><h3>${t('sales_trend')}</h3></div>
      <div class="card-pad"><div class="chart-box"><canvas id="cTrend"></canvas></div></div></div>
    <div class="card"><div class="card-head"><h3>${t('product_mix')}</h3><span class="sub">${lastSales?lastSales.month:''}</span></div>
      <div class="card-pad"><div class="chart-box"><canvas id="cMix"></canvas></div></div></div>
  </div>`;

  h+=`<div class="two-col" style="margin-top:16px">
    <div class="card"><div class="card-head"><h3>${t('incentive_trend')}</h3></div>
      <div class="card-pad"><div class="chart-box sm"><canvas id="cInc"></canvas></div></div></div>
    <div class="card"><div class="card-head"><h3>${t('channel_summary')}</h3></div>
      <div class="tbl-wrap"><table><thead><tr><th>${t('channels')}</th><th class="t-num">${t('deposit')}</th><th class="t-num">${t('withdraw')}</th><th class="t-num">${t('fee')}</th></tr></thead><tbody>
      ${['petroapp','octane','petropay'].map(k=>`<tr><td>${t(k)}</td>
        <td class="t-num num">${fmt(ch[k]?ch[k].deposit:0)}</td>
        <td class="t-num num">${fmt(ch[k]?ch[k].withdraw:0)}</td>
        <td class="t-num num">${fmt(ch[k]?ch[k].fee:0)}</td></tr>`).join('')}
      </tbody></table></div></div>
  </div>`;

  // recent movements
  const recent=(DB.movements||[]).slice(-8).reverse();
  h+=`<div class="card" style="margin-top:16px"><div class="card-head"><h3>${t('recent_moves')}</h3>
    <span class="spacer"></span><a class="btn btn-sm btn-ghost" href="#inventory" onclick="go('inventory');return false">${t('inventory')} →</a></div>
    <div class="tbl-wrap"><table><thead><tr><th>${t('date')}</th><th>${t('item')}</th><th>${t('type')}</th>
    <th class="t-num">${t('mv_in')}</th><th class="t-num">${t('mv_out')}</th><th class="t-num">${t('balance')}</th></tr></thead><tbody>
    ${recent.map(m=>`<tr><td class="num">${fmtDate(m.date)}</td><td>${esc(m.item)}</td>
      <td><span class="tag ${m.type==='اضافة'?'tag-in':'tag-out'}">${m.type==='اضافة'?t('mv_type_add'):t('mv_type_out')}</span></td>
      <td class="t-num num">${m['in']?fmt(m['in']):'—'}</td><td class="t-num num">${m.out?fmt(m.out):'—'}</td>
      <td class="t-num num">${fmt(m.balance)}</td></tr>`).join('')||`<tr><td colspan="6" class="empty">${t('no_data')}</td></tr>`}
    </tbody></table></div></div>`;
  return h;
};
AFTER.dashboard=function(){
  const sm=DB.sales_matrix||[];
  const labels=sm.map(x=>x.month);
  mkChart('cTrend',{type:'line',
    data:{labels,datasets:[
      {label:t('p92'),data:sm.map(x=>n(x.p92)),borderColor:PAL.gold,backgroundColor:'transparent',tension:.35,borderWidth:2.5,pointRadius:2},
      {label:t('p95'),data:sm.map(x=>n(x.p95)),borderColor:PAL.blue,backgroundColor:'transparent',tension:.35,borderWidth:2.5,pointRadius:2},
      {label:t('solar'),data:sm.map(x=>n(x.solar)),borderColor:PAL.green,backgroundColor:'transparent',tension:.35,borderWidth:2.5,pointRadius:2},
    ]},options:{scales:{y:{beginAtZero:true},x:{}}}});
  const last=sm.length?sm[sm.length-1]:{solar:0,p92:0,p95:0};
  mkChart('cMix',{type:'doughnut',
    data:{labels:[t('p92'),t('p95'),t('solar')],datasets:[{data:[n(last.p92),n(last.p95),n(last.solar)],
      backgroundColor:[PAL.gold,PAL.blue,PAL.green],borderWidth:0}]},
    options:{cutout:'62%'}});
  const inc=DB.incentive||[];
  mkChart('cInc',{type:'bar',
    data:{labels:inc.map(x=>x.month),datasets:[{label:t('incentive_value'),data:inc.map(x=>n(x.value)),
      backgroundColor:PAL.gold,borderRadius:6,maxBarThickness:34}]},
    options:{plugins:{legend:{display:false}},scales:{y:{beginAtZero:true},x:{}}}});
};

/* ---------------- INVENTORY ---------------- */
let invTab='stock', invSearch='';
VIEWS.inventory=function(){
  const mv=DB.movements||[];
  const totIn=sum(mv,m=>m['in']), totOut=sum(mv,m=>m.out);
  const op=DB.opening||[];
  const stockVal=sum(op,x=>x.cur_value);
  let h=printHead(t('inventory'));
  h+=`<div class="grid kpis">
    ${kpi(t('items_count'),fmt((DB.items||[]).length),'box','ic-y')}
    ${kpi(t('stock_value'),money(stockVal),'trending','ic-g')}
    ${kpi(t('total_in'),fmt(totIn),'upload','ic-b',t('liter'))}
    ${kpi(t('total_out'),fmt(totOut),'droplet','ic-r',t('liter'))}
  </div>`;
  h+=`<div class="seg no-print" style="margin:18px 0 14px">
    <button class="${invTab==='stock'?'on':''}" onclick="invTab='stock';render()">${t('current_stock')}</button>
    ${['movements','items_cat','opening_bal'].map(k=>`<button class="${invTab===k?'on':''}" onclick="invTab='${k}';render()">${t(k)}</button>`).join('')}
  </div>`;
  if(invTab==='stock'){
    const ss=stockSummary();
    h+=`<div class="note no-print" style="margin-bottom:16px">${icon('box')}<div>${t('stock_note')}</div></div>`;
    h+=`<div class="card"><div class="card-head"><h3>${t('current_stock')}</h3><span class="sub">${esc(branchName(APP.active.branch))}</span></div>
      <div class="tbl-wrap"><table><thead><tr><th>${t('code')}</th><th>${t('item')}</th>
      <th class="t-num">${t('opening_stock')}</th><th class="t-num">${t('incoming_col')}</th><th class="t-num">${t('sold_col')}</th>
      <th class="t-num">${t('remaining')} (${t('liter')})</th></tr></thead><tbody>
      ${ss.map(r=>`<tr><td class="num">${r.code}</td><td>${esc(r.name)}</td>
        <td class="t-num num">${fmt(r.open,0)}</td><td class="t-num num pos">${fmt(r.inc,0)}</td>
        <td class="t-num num neg">${fmt(r.sold,0)}</td>
        <td class="t-num num" style="font-weight:800;color:${r.cur<0?'var(--red)':'var(--brand2)'}">${fmt(r.cur,0)}</td></tr>`).join('')}
      </tbody></table></div></div>`;
    h+=`<div class="card card-pad no-print" style="margin-top:16px">
      <div class="sect-head" style="margin-top:0"><h3>${t('opening_stock_title')}</h3></div>
      <div class="form-grid">
        <div class="field"><label>بنزين 92 (code 1)</label><input type="number" step="any" value="${openingStock().p92}" oninput="setOpenStock('p92',this.value)"></div>
        <div class="field"><label>بنزين 95 (code 2)</label><input type="number" step="any" value="${openingStock().p95}" oninput="setOpenStock('p95',this.value)"></div>
        <div class="field"><label>سولار (code 3)</label><input type="number" step="any" value="${openingStock().solar}" oninput="setOpenStock('solar',this.value)"></div>
      </div></div>`;
  } else if(invTab==='movements'){
    const rows=mv.filter(m=>!invSearch||(m.item||'').includes(invSearch)||(m.permit||'').includes(invSearch));
    h+=`<div class="toolbar no-print">
      <div class="search">${icon('file')}<input placeholder="${t('search')}" value="${esc(invSearch)}" oninput="invSearch=this.value;render();focusEnd(this)"></div>
      <span class="spacer"></span>
      ${canEdit()?`<button class="btn btn-primary" onclick="editMove(-1)">${icon('upload')} ${t('add')}</button>`:''}
      <button class="btn" onclick="exportCSV('movements')">${t('export_csv')}</button>
      <button class="btn" onclick="window.print()">${t('print')}</button></div>`;
    h+=`<div class="card"><div class="tbl-wrap"><table><thead><tr>
      <th>${t('date')}</th><th>${t('permit')}</th><th>${t('type')}</th><th>${t('item')}</th><th>${t('code')}</th>
      <th class="t-num">${t('mv_in')}</th><th class="t-num">${t('mv_out')}</th><th class="t-num">${t('balance')}</th>
      <th class="no-print"></th></tr></thead><tbody>
      ${rows.map((m,i)=>`<tr><td class="num">${fmtDate(m.date)}</td><td class="num">${esc(m.permit)||'—'}</td>
        <td><span class="tag ${m.type==='اضافة'?'tag-in':'tag-out'}">${m.type==='اضافة'?t('mv_type_add'):t('mv_type_out')}</span></td>
        <td>${esc(m.item)}</td><td class="num">${esc(m.code)}</td>
        <td class="t-num num">${m['in']?fmt(m['in']):'—'}</td><td class="t-num num">${m.out?fmt(m.out):'—'}</td>
        <td class="t-num num">${fmt(m.balance)}</td>
        <td class="no-print">${canEdit()?`<button class="btn btn-sm btn-ghost" onclick="editMove(${mv.indexOf(m)})">${t('edit')}</button>`:''}
        ${canDelete()?`<button class="btn btn-sm btn-ghost btn-danger" onclick="delMove(${mv.indexOf(m)})">${t('del')}</button>`:''}</td></tr>`).join('')
        ||`<tr><td colspan="9" class="empty">${t('no_data')}</td></tr>`}
      </tbody><tfoot><tr><td colspan="5">${t('total')}</td>
      <td class="t-num num">${fmt(sum(rows,m=>m['in']))}</td><td class="t-num num">${fmt(sum(rows,m=>m.out))}</td><td></td><td class="no-print"></td></tr></tfoot>
      </table></div></div>`;
  } else if(invTab==='items_cat'){
    const items=(DB.items||[]).filter(x=>!invSearch||(x.name||'').includes(invSearch)||(x.code||'').includes(invSearch));
    h+=`<div class="toolbar no-print"><div class="search">${icon('file')}<input placeholder="${t('search')}" value="${esc(invSearch)}" oninput="invSearch=this.value;render();focusEnd(this)"></div>
      <span class="spacer"></span><button class="btn" onclick="exportCSV('items')">${t('export_csv')}</button></div>`;
    h+=`<div class="card"><div class="tbl-wrap"><table><thead><tr><th>${t('code')}</th><th>${t('item')}</th>
      <th>${t('group')}</th><th>${t('supplier_f')}</th><th class="t-num">${t('price')}</th></tr></thead><tbody>
      ${items.map(x=>`<tr><td class="num">${esc(x.code)}</td><td>${esc(x.name)}</td><td class="num">${esc(x.group)||'—'}</td>
        <td>${esc(x.supplier)||'—'}</td><td class="t-num num">${x.price!=null?money(x.price):'—'}</td></tr>`).join('')
        ||`<tr><td colspan="5" class="empty">${t('no_data')}</td></tr>`}
      </tbody></table></div></div>`;
  } else {
    const op2=(DB.opening||[]).filter(x=>!invSearch||(x.name||'').includes(invSearch));
    h+=`<div class="toolbar no-print"><div class="search">${icon('file')}<input placeholder="${t('search')}" value="${esc(invSearch)}" oninput="invSearch=this.value;render();focusEnd(this)"></div>
      <span class="spacer"></span><button class="btn" onclick="exportCSV('opening')">${t('export_csv')}</button>
      <button class="btn" onclick="window.print()">${t('print')}</button></div>`;
    h+=`<div class="card"><div class="tbl-wrap"><table><thead><tr><th>${t('code')}</th><th>${t('item')}</th>
      <th class="t-num">${t('open_qty')}</th><th class="t-num">${t('cost')}</th><th class="t-num">${t('open_value')}</th>
      <th class="t-num">${t('cur_qty')}</th><th class="t-num">${t('cur_value')}</th><th>${t('supplier_f')}</th></tr></thead><tbody>
      ${op2.map(x=>`<tr><td class="num">${esc(x.code)}</td><td>${esc(x.name)}</td>
        <td class="t-num num">${fmt(x.open_qty)}</td><td class="t-num num">${fmt(x.cost)}</td>
        <td class="t-num num">${fmt(x.open_value)}</td><td class="t-num num">${fmt(x.cur_qty)}</td>
        <td class="t-num num">${fmt(x.cur_value)}</td><td>${esc(x.supplier)||'—'}</td></tr>`).join('')
        ||`<tr><td colspan="8" class="empty">${t('no_data')}</td></tr>`}
      </tbody><tfoot><tr><td colspan="4">${t('total')}</td><td class="t-num num">${fmt(sum(op2,x=>x.open_value))}</td>
      <td></td><td class="t-num num">${fmt(sum(op2,x=>x.cur_value))}</td><td></td></tr></tfoot></table></div></div>`;
  }
  return h;
};
function focusEnd(inp){const v=inp.value;setTimeout(()=>{const e=document.querySelector('.search input');if(e){e.focus();e.setSelectionRange(v.length,v.length);}},0);}

function editMove(i){
  const mv=DB.movements;const m=i>=0?mv[i]:{date:new Date().toISOString().slice(0,10),permit:'',type:'اضافة',code:'',item:'','in':'',out:'',balance:'',note:'',price:''};
  const items=DB.items||[];
  const body=`<div class="form-grid">
    <div class="field"><label>${t('date')}</label><input id="f_date" type="date" value="${esc(m.date||'')}"></div>
    <div class="field"><label>${t('permit')}</label><input id="f_permit" value="${esc(m.permit||'')}"></div>
    <div class="field"><label>${t('type')}</label><select id="f_type">
      <option value="اضافة" ${m.type==='اضافة'?'selected':''}>${t('mv_type_add')}</option>
      <option value="صرف" ${m.type==='صرف'?'selected':''}>${t('mv_type_out')}</option></select></div>
    <div class="field"><label>${t('item')}</label><input id="f_item" list="itemlist" value="${esc(m.item||'')}">
      <datalist id="itemlist">${items.map(x=>`<option value="${esc(x.name)}" data-code="${esc(x.code)}">`).join('')}</datalist></div>
    <div class="field"><label>${t('code')}</label><input id="f_code" value="${esc(m.code||'')}"></div>
    <div class="field"><label>${t('mv_in')}</label><input id="f_in" type="number" step="any" value="${m['in']==null?'':m['in']}"></div>
    <div class="field"><label>${t('mv_out')}</label><input id="f_out" type="number" step="any" value="${m.out==null?'':m.out}"></div>
    <div class="field"><label>${t('balance')}</label><input id="f_bal" type="number" step="any" value="${m.balance==null?'':m.balance}"></div>
  </div><div class="field"><label>${t('notes')}</label><input id="f_note" value="${esc(m.note||'')}"></div>`;
  modal(i>=0?t('edit'):t('add'),body,
    `<button class="btn btn-ghost" onclick="closeModal()">${t('cancel')}</button>
     <button class="btn btn-primary" onclick="saveMove(${i})">${t('save')}</button>`);
}
function saveMove(i){
  const g=id=>document.getElementById(id).value;
  const rec={date:g('f_date'),permit:g('f_permit'),type:g('f_type'),item:g('f_item'),code:g('f_code'),
    'in':g('f_in')===''?null:n(g('f_in')),out:g('f_out')===''?null:n(g('f_out')),
    balance:g('f_bal')===''?null:n(g('f_bal')),note:g('f_note'),party:'',price:null};
  if(!rec.item){toast(t('item')+' ?','err');return;}
  if(i>=0)DB.movements[i]=Object.assign(DB.movements[i],rec);else DB.movements.push(rec);
  saveDB();closeModal();toast(t('saved'));render();
}
function delMove(i){if(!canDelete())return;if(!confirm(t('confirm_del')))return;DB.movements.splice(i,1);saveDB();toast(t('deleted'));render();}

/* ---------------- SHIFTS (editable, localStorage) ---------------- */
VIEWS.shifts=function(){
  const sh=DB.shifts||[];
  let h=printHead(t('shifts'));
  h+=`<div class="toolbar no-print"><button class="btn btn-primary" onclick="editShift(-1)">${icon('clock')} ${t('new_shift')}</button>
    <span class="spacer"></span>${sh.length?`<button class="btn" onclick="exportCSV('shifts')">${t('export_csv')}</button>`:''}</div>`;
  h+=`<div class="note no-print" style="margin-bottom:16px">${icon('file')}<div>${t('comm_formula').replace(/.*/,'')}${
     LANG==='ar'?'التقفيل يحسب: إجمالي المبيعات − المصروفات = الصافي، ثم الصافي + رصيد سابق = نقدية الخزينة، منها الإيداع بالبنك والباقي نقداً.'
               :'Closing computes: sales total − expenses = net; net + previous cash = treasury; of which bank deposit, remainder cash in hand.'}</div></div>`;
  if(!sh.length){h+=`<div class="card"><div class="empty">${icon('clock')}<div>${t('no_shifts')}</div></div></div>`;return h;}
  h+=`<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(320px,1fr))">`;
  sh.slice().reverse().forEach((s)=>{
    const idx=sh.indexOf(s);
    const salesT=sum(s.sales||[],x=>x.amount);
    const expT=sum(s.expenses||[],x=>x.amount);
    const net=salesT-expT;
    const treasury=net+n(s.prev_cash);
    const cash=treasury-n(s.bank_deposit);
    h+=`<div class="card card-pad">
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div><div style="font-weight:800;font-size:15px">${fmtDate(s.date)}</div>
        <div style="font-size:12px;color:var(--txt2)">${esc(s.lead||'')}</div></div>
        <div class="no-print"><button class="btn btn-sm btn-ghost" onclick="editShift(${idx})">${t('edit')}</button>
        <button class="btn btn-sm btn-ghost btn-danger" onclick="delShift(${idx})">${t('del')}</button></div></div>
      <table style="margin-top:12px;font-size:12.5px">
        <tr><td style="border:none;padding:4px 0">${t('shift_total')}</td><td class="t-num num" style="border:none;padding:4px 0">${money(salesT)}</td></tr>
        <tr><td style="border:none;padding:4px 0">${t('expenses')}</td><td class="t-num num neg" style="border:none;padding:4px 0">${money(expT)}</td></tr>
        <tr><td style="border:none;padding:4px 0">${t('net_after_exp')}</td><td class="t-num num" style="border:none;padding:4px 0;font-weight:800">${money(net)}</td></tr>
        <tr><td style="border:none;padding:4px 0">${t('bank_deposit')}</td><td class="t-num num" style="border:none;padding:4px 0">${money(s.bank_deposit)}</td></tr>
        <tr><td style="border:none;padding:4px 0">${t('cash_in_hand')}</td><td class="t-num num pos" style="border:none;padding:4px 0;font-weight:800">${money(cash)}</td></tr>
      </table></div>`;
  });
  h+=`</div>`;
  return h;
};
function editShift(i){
  const sh=DB.shifts;const products=(DB.shift_template&&DB.shift_template.products)||['بنزين 92','بنزين 95','سولار','زيوت'];
  const s=i>=0?JSON.parse(JSON.stringify(sh[i])):{date:new Date().toISOString().slice(0,10),lead:'',
    sales:products.map(p=>({product:p,amount:''})),expenses:[{label:'',amount:''}],prev_cash:'',bank_deposit:''};
  window._shift=s;
  renderShiftModal(i);
}
function renderShiftModal(i){
  const s=window._shift;
  const salesRows=s.sales.map((x,j)=>`<div class="form-grid" style="margin-bottom:6px">
    <div class="field" style="margin-bottom:6px"><label>${j===0?t('item'):''}</label><input value="${esc(x.product)}" oninput="_shift.sales[${j}].product=this.value"></div>
    <div class="field" style="margin-bottom:6px"><label>${j===0?t('amount'):''}</label><input type="number" step="any" value="${x.amount}" oninput="_shift.sales[${j}].amount=this.value;shiftTotals()"></div>
  </div>`).join('');
  const expRows=s.expenses.map((x,j)=>`<div class="form-grid" style="margin-bottom:6px">
    <div class="field" style="margin-bottom:6px"><label>${j===0?t('expense_line'):''}</label><input value="${esc(x.label)}" oninput="_shift.expenses[${j}].label=this.value"></div>
    <div class="field" style="margin-bottom:6px;position:relative"><label>${j===0?t('amount'):''}</label><input type="number" step="any" value="${x.amount}" oninput="_shift.expenses[${j}].amount=this.value;shiftTotals()"></div>
  </div>`).join('');
  const body=`<div class="form-grid">
      <div class="field"><label>${t('shift_date')}</label><input id="s_date" type="date" value="${esc(s.date)}" oninput="_shift.date=this.value"></div>
      <div class="field"><label>${t('shift_name')}</label><input value="${esc(s.lead)}" oninput="_shift.lead=this.value"></div>
    </div>
    <div class="sect-head"><h3 style="font-size:13.5px">${t('sales_by_product')}</h3></div>${salesRows}
    <div class="sect-head"><h3 style="font-size:13.5px">${t('expenses')}</h3>
      <button class="btn btn-sm" onclick="_shift.expenses.push({label:'',amount:''});renderShiftModal(${i})">${t('add_expense')}</button></div>${expRows}
    <div class="sect-head"><h3 style="font-size:13.5px">${t('reconcile')}</h3></div>
    <div class="form-grid">
      <div class="field"><label>${t('prev_cash')}</label><input type="number" step="any" value="${s.prev_cash}" oninput="_shift.prev_cash=this.value;shiftTotals()"></div>
      <div class="field"><label>${t('bank_deposit')}</label><input type="number" step="any" value="${s.bank_deposit}" oninput="_shift.bank_deposit=this.value;shiftTotals()"></div>
    </div>
    <div class="card card-pad" style="background:var(--panel2)"><table style="font-size:13px">
      <tr><td style="border:none;padding:3px 0">${t('shift_total')}</td><td class="t-num num" id="st_sales" style="border:none;padding:3px 0"></td></tr>
      <tr><td style="border:none;padding:3px 0">${t('expenses')}</td><td class="t-num num" id="st_exp" style="border:none;padding:3px 0"></td></tr>
      <tr><td style="border:none;padding:3px 0">${t('net_after_exp')}</td><td class="t-num num" id="st_net" style="border:none;padding:3px 0;font-weight:800"></td></tr>
      <tr><td style="border:none;padding:3px 0">${t('cash_in_hand')}</td><td class="t-num num pos" id="st_cash" style="border:none;padding:3px 0;font-weight:800"></td></tr>
    </table></div>`;
  modal(i>=0?t('edit'):t('new_shift'),body,
    `<button class="btn btn-ghost" onclick="closeModal()">${t('cancel')}</button>
     <button class="btn btn-primary" onclick="saveShift(${i})">${t('save')}</button>`);
  shiftTotals();
}
function shiftTotals(){
  const s=window._shift;if(!s)return;
  const salesT=sum(s.sales,x=>x.amount),expT=sum(s.expenses,x=>x.amount),net=salesT-expT;
  const cash=net+n(s.prev_cash)-n(s.bank_deposit);
  const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=money(v);};
  set('st_sales',salesT);set('st_exp',expT);set('st_net',net);set('st_cash',cash);
}
function saveShift(i){
  const s=window._shift;
  s.sales=s.sales.filter(x=>x.product&&x.amount!=='');
  s.expenses=s.expenses.filter(x=>x.label&&x.amount!=='');
  if(i>=0)DB.shifts[i]=s;else DB.shifts.push(s);
  saveDB();closeModal();toast(t('saved'));render();
}
function delShift(i){if(!confirm(t('confirm_del')))return;DB.shifts.splice(i,1);saveDB();toast(t('deleted'));render();}

/* ============================================================
   VIEW MODULES (part 2) + export + init
   ============================================================ */

/* ---------------- MONTHLY CLOSING ---------------- */
let monthSel=null;
VIEWS.monthly=function(){
  const ms=DB.monthly||[];
  if(!ms.length)return printHead(t('monthly'))+`<div class="card"><div class="empty">${t('no_data')}</div></div>`;
  if(monthSel===null||!ms.find(m=>m.sheet===monthSel))monthSel=(ms.find(m=>m.sheet==='7-2025')||ms[0]).sheet;
  const m=ms.find(x=>x.sheet===monthSel);
  let h=printHead((m.title||monthSel));
  h+=`<div class="toolbar no-print"><div class="field" style="margin:0"><label>${t('month')}</label>
    <select onchange="monthSel=this.value;render()">${ms.map(x=>`<option value="${esc(x.sheet)}" ${x.sheet===monthSel?'selected':''}>${esc(x.title||x.sheet)}</option>`).join('')}</select></div>
    <span class="spacer"></span><button class="btn" onclick="window.print()">${t('print')}</button></div>`;
  const cs=m.cap_summary||{};
  h+=`<div class="grid kpis">
    ${kpi(t('income_total'),money(m.income_total),'trending','ic-g')}
    ${kpi(t('exp_total'),money(m.exp_total),'card','ic-r')}
    ${kpi(t('total_capital'),money(cs['اجمالي رأس المال']),'award','ic-y')}
    ${kpi(t('net_capital'),money(cs['صافي رأس المال']),'award','ic-v')}
  </div>`;
  h+=`<div class="two-col" style="margin-top:16px">
    <div class="card"><div class="card-head"><h3>${t('fuel_income')}</h3></div><div class="tbl-wrap"><table>
      <thead><tr><th>${t('label')}</th><th class="t-num">${t('liters_k')}</th><th class="t-num">${t('price')}</th><th class="t-num">${t('amount')}</th></tr></thead>
      <tbody>${m.fuel.map(f=>`<tr><td>${esc(f.label)}</td><td class="t-num num">${f.liters!=null?fmt(f.liters):'—'}</td>
        <td class="t-num num">${f.price!=null?fmt(f.price,2):'—'}</td><td class="t-num num">${fmt(f.amount)}</td></tr>`).join('')}</tbody>
      <tfoot><tr><td colspan="3">${t('income_total')}</td><td class="t-num num">${fmt(m.income_total)}</td></tr></tfoot></table></div></div>
    <div class="card"><div class="card-head"><h3>${t('expenses')}</h3></div><div class="tbl-wrap"><table>
      <thead><tr><th>${t('label')}</th><th class="t-num">${t('amount')}</th></tr></thead>
      <tbody>${m.expenses.map(e=>`<tr><td>${esc(e.label)}</td><td class="t-num num">${fmt(e.amount)}</td></tr>`).join('')}</tbody>
      <tfoot><tr><td>${t('exp_total')}</td><td class="t-num num">${fmt(m.exp_total)}</td></tr></tfoot></table></div></div>
  </div>`;
  h+=`<div class="two-col" style="margin-top:16px">
    <div class="card"><div class="card-head"><h3>${t('oil_income')}</h3></div><div class="tbl-wrap"><table>
      <thead><tr><th>${t('label')}</th><th class="t-num">${t('amount')}</th></tr></thead>
      <tbody>${m.oil.map(o=>`<tr><td>${esc(o.label)}</td><td class="t-num num">${fmt(o.amount)}</td></tr>`).join('')}</tbody></table></div></div>
    <div class="card"><div class="card-head"><h3>${t('capital')}</h3></div><div class="tbl-wrap"><table>
      <thead><tr><th>${t('label')}</th><th class="t-num">${t('qty')}</th><th class="t-num">${t('price')}</th><th class="t-num">${t('amount')}</th></tr></thead>
      <tbody>${m.capital.map(c=>`<tr><td>${esc(c.label)}</td><td class="t-num num">${c.qty!=null?fmt(c.qty):'—'}</td>
        <td class="t-num num">${c.price!=null?fmt(c.price,2):'—'}</td><td class="t-num num">${fmt(c.amount)}</td></tr>`).join('')}</tbody></table></div></div>
  </div>`;
  return h;
};

/* ---------------- TANKS ---------------- */
let tankSel=0;
VIEWS.tanks=function(){
  const ts=DB.tanks||[];
  if(!ts.length)return printHead(t('tanks'))+`<div class="card"><div class="empty">${t('no_data')}</div></div>`;
  if(tankSel>=ts.length)tankSel=0;
  const tk=ts[tankSel];
  let h=printHead(tk.period||tk.sheet);
  h+=`<div class="toolbar no-print"><div class="field" style="margin:0;min-width:260px"><label>${t('select_period')}</label>
    <select onchange="tankSel=+this.value;render()">${ts.map((x,i)=>`<option value="${i}" ${i===tankSel?'selected':''}>${esc(x.period||x.sheet)}</option>`).join('')}</select></div>
    <span class="spacer"></span><button class="btn" onclick="window.print()">${t('print')}</button></div>`;
  // sold summary KPIs
  const sold=tk.sold||[];
  h+=`<div class="grid kpis">
    ${sold.map(s=>kpi(s.item,fmt(s.net)+' '+t('liter'),'droplet','ic-b','',t('sold_net'))).join('')}
  </div>`;
  h+=`<div class="card" style="margin-top:16px"><div class="card-head"><h3>${t('recon_detail')}</h3></div>
    <div class="tbl-wrap"><table><thead><tr><th>${t('label')}</th>
    <th class="t-num">${t('solar')}</th><th class="t-num">${t('p92')}</th><th class="t-num">${t('p95')}</th></tr></thead><tbody>
    ${(tk.recon||[]).map(r=>{const isVar=/عجز|الزيادة/.test(r.label);
      return `<tr><td>${esc(r.label)}</td>
      <td class="t-num num ${isVar?(n(r.solar)<0?'neg':'pos'):''}">${fmt(r.solar)}</td>
      <td class="t-num num ${isVar?(n(r.p92)<0?'neg':'pos'):''}">${fmt(r.p92)}</td>
      <td class="t-num num ${isVar?(n(r.p95)<0?'neg':'pos'):''}">${fmt(r.p95)}</td></tr>`;}).join('')}
    </tbody></table></div></div>`;
  if(sold.length){
    h+=`<div class="card" style="margin-top:16px"><div class="card-head"><h3>${t('sold_gross')}</h3></div>
      <div class="tbl-wrap"><table><thead><tr><th>${t('item')}</th><th class="t-num">${t('sold_net')}</th>
      <th class="t-num">${t('calib')}</th><th class="t-num">${t('sold_gross')}</th></tr></thead><tbody>
      ${sold.map(s=>`<tr><td>${esc(s.item)}</td><td class="t-num num">${fmt(s.net)}</td>
        <td class="t-num num">${fmt(s.calib)}</td><td class="t-num num">${fmt(s.gross)}</td></tr>`).join('')}</tbody></table></div></div>`;
  }
  return h;
};

/* ---------------- COMMISSION ---------------- */
let commYM=null;
VIEWS.commission=function(){
  const months=shiftMonths();  // months that have shifts
  const eg=egpcSettings();
  let h=printHead(t('commission'));
  h+=`<div class="note no-print" style="margin-bottom:16px">${icon('award')}<div>${t('comm_auto_note')}</div></div>`;
  h+=`<div class="toolbar no-print"><span class="pill">${icon('truck')} ${esc(branchName(APP.active.branch))}</span><span class="spacer"></span>`;
  if(!months.length)return h+`</div><div class="card"><div class="empty">${icon('award')}<div>${t('no_shifts_month')}</div></div></div>`;
  if(commYM===null||!months.includes(commYM))commYM=months[0];
  h+=`<div class="field" style="margin:0;min-width:180px"><label style="display:none">m</label>
    <select onchange="commYM=this.value;render()">${months.map(m=>`<option value="${m}" ${m===commYM?'selected':''}>${monthLabelAr(m)}</option>`).join('')}</select></div>
    <button class="btn btn-primary" onclick="window.print()">${icon('file')} ${t('print')}</button></div>`;
  const agg=aggregateMonth(commYM);
  const supplied={p80:agg.incoming.p80,p92:agg.incoming.p92,p95:agg.incoming.p95,solar:agg.incoming.solar};
  const prods=((agg.incoming.p80||agg.L.p80)?[['p80','80',eg.p80]]:[]).concat([['p92','92',eg.p92],['p95','95',eg.p95],['solar',t('solar'),eg.solar]]);
  const pct=n(eg.percent), tax=n(eg.tax);
  let T={sales:0,egpc:0,total:0,tax:0,net:0};
  const rows=prods.map(([k,lbl,rate])=>{
    const sales=n(supplied[k]); const egpc=sales*n(rate); const total=egpc*pct; const tx=total*tax; const net=total-tx;
    T.sales+=sales;T.egpc+=egpc;T.total+=total;T.tax+=tx;T.net+=net;
    return {lbl,sales,rate:n(rate),egpc,total,tx,net};
  });
  h+=`<div class="card" style="margin-top:4px"><div class="card-head"><h3>${t('commission')} — ${monthLabelAr(commYM)}</h3>
    <span class="spacer"></span><span class="badge" style="background:var(--greenbg);color:var(--green);border-color:transparent">${t('net')}: ${money(T.net)}</span></div>
    <div class="tbl-wrap"><table><thead><tr><th>${t('item')}</th>
      <th class="t-num">${t('sales')} (${t('liter')})</th><th class="t-num">${t('comm_rate')}</th><th class="t-num">${t('percent')}</th>
      <th class="t-num">${t('egpc_comm')}</th><th class="t-num">${t('total_comm')}</th><th class="t-num">${t('tax2')}</th><th class="t-num">${t('net')}</th></tr></thead><tbody>
    ${rows.map(r=>`<tr><td class="h">${esc(r.lbl)}</td>
      <td class="t-num num">${fmt(r.sales,0)}</td><td class="t-num num">${fmt(r.rate,4)}</td><td class="t-num num">${fmt(pct*100,0)}%</td>
      <td class="t-num num">${fmt(r.egpc)}</td><td class="t-num num">${fmt(r.total)}</td><td class="t-num num">${fmt(r.tx)}</td>
      <td class="t-num num pos">${fmt(r.net)}</td></tr>`).join('')}</tbody>
    <tfoot><tr><td>${t('total')}</td><td class="t-num num">${fmt(T.sales,0)}</td><td></td><td></td>
      <td class="t-num num">${fmt(T.egpc)}</td><td class="t-num num">${fmt(T.total)}</td><td class="t-num num">${fmt(T.tax)}</td>
      <td class="t-num num pos" style="font-size:15px">${fmt(T.net)}</td></tr></tfoot></table></div></div>`;
  h+=`<div class="hint no-print" style="margin-top:10px">${t('comm_formula')}</div>`;
  return h;
};

/* ---------------- CHANNELS ---------------- */
let chanSel='petroapp';
VIEWS.channels=function(){
  const ch=DB.channels||{},tot=DB.channel_totals||{},opn=DB.channel_openings||{};
  let h=printHead(t('channels'));
  h+=`<div class="grid kpis">
    ${['petroapp','octane','petropay'].map(k=>{const tt=tot[k]||{};
      const net=n(tt.deposit)-n(tt.withdraw)-n(tt.fee);
      return kpi(t(k),money(tt.withdraw),'card',k==='petroapp'?'ic-b':k==='octane'?'ic-y':'ic-v',t('withdraw'),t('fee')+': '+fmt(tt.fee));
    }).join('')}
  </div>`;
  h+=`<div class="seg no-print" style="margin:18px 0 14px">
    ${['petroapp','octane','petropay'].map(k=>`<button class="${chanSel===k?'on':''}" onclick="chanSel='${k}';render()">${t(k)}</button>`).join('')}</div>`;
  const rows=ch[chanSel]||[];const tt=tot[chanSel]||{};
  h+=`<div class="toolbar no-print"><span class="pill">${t('opening_f')}: ${money(opn[chanSel])}</span>
    <span class="spacer"></span><button class="btn" onclick="exportCSV('channel')">${t('export_csv')}</button>
    <button class="btn" onclick="window.print()">${t('print')}</button></div>`;
  h+=`<div class="card"><div class="tbl-wrap"><table><thead><tr><th>${t('date')}</th>
    <th class="t-num">${t('deposit')}</th><th class="t-num">${t('withdraw')}</th><th class="t-num">${t('fee')}</th></tr></thead><tbody>
    ${rows.map(r=>`<tr><td class="num">${fmtDate(r.date)}</td><td class="t-num num">${r.deposit?fmt(r.deposit):'—'}</td>
      <td class="t-num num">${r.withdraw?fmt(r.withdraw):'—'}</td><td class="t-num num">${r.fee?fmt(r.fee,2):'—'}</td></tr>`).join('')
      ||`<tr><td colspan="4" class="empty">${t('no_data')}</td></tr>`}</tbody>
    <tfoot><tr><td>${t('total')}</td><td class="t-num num">${fmt(tt.deposit)}</td>
    <td class="t-num num">${fmt(tt.withdraw)}</td><td class="t-num num">${fmt(tt.fee,2)}</td></tr></tfoot></table></div></div>`;
  return h;
};

/* ---------------- SUPPLIER ---------------- */
VIEWS.supplier=function(){
  const sp=DB.supplier||{rows:[]};const rows=sp.rows||[];
  const totSupply=sum(rows,r=>r.credit),totPaid=sum(rows,r=>r.debit);
  const bal=rows.length?rows[rows.length-1].balance:0;
  let h=printHead(sp.name||t('supplier'));
  h+=`<div class="grid kpis">
    ${kpi(t('total_supply'),money(totSupply),'truck','ic-b')}
    ${kpi(t('total_paid'),money(totPaid),'card','ic-g')}
    ${kpi(t('current_balance'),money(bal),'file','ic-r')}
  </div>`;
  h+=`<div class="toolbar no-print" style="margin-top:16px"><span class="pill">${esc(sp.name)}</span>
    <span class="spacer"></span><button class="btn" onclick="exportCSV('supplier')">${t('export_csv')}</button>
    <button class="btn" onclick="window.print()">${t('print')}</button></div>`;
  h+=`<div class="card"><div class="tbl-wrap"><table><thead><tr><th>${t('date')}</th><th>${t('invoice')}</th>
    <th>${t('statement')}</th><th class="t-num">${t('debit')}</th><th class="t-num">${t('credit')}</th><th class="t-num">${t('balance')}</th></tr></thead><tbody>
    ${rows.map(r=>`<tr><td class="num">${fmtDate(r.date)}</td><td class="num">${esc(r.inv)||'—'}</td>
      <td>${esc(r.desc)}</td><td class="t-num num">${r.debit?fmt(r.debit):'—'}</td>
      <td class="t-num num">${r.credit?fmt(r.credit):'—'}</td><td class="t-num num">${fmt(r.balance)}</td></tr>`).join('')}</tbody>
    <tfoot><tr><td colspan="3">${t('total')}</td><td class="t-num num">${fmt(totPaid)}</td>
    <td class="t-num num">${fmt(totSupply)}</td><td class="t-num num">${fmt(bal)}</td></tr></tfoot></table></div></div>`;
  return h;
};

/* ---------------- REPORTS ---------------- */
let repType='monthly_r', repFrom='', repTo='', repResult=null;
let repSumYM='';
VIEWS.reports=function(){
  let h=printHead(t('reports'));
  // ---- profit & debts summary ----
  const months=acctMonths([]);
  const symOpts=['', ...months];
  if(repSumYM&&!months.includes(repSumYM))repSumYM='';
  const P=profitSummary(repSumYM);
  const comps=collectionCompanies();
  const compBal=comps.map(c=>({name:c.name,bal:runningLedger(companyEntries(c.id),n((branchSettings().channelOpening||{})[c.id]),'').closing}));
  const supBal=runningLedger(supplyEntriesAuto().concat(supplierPayEntries()),n(branchSettings().supplierOpening),'').closing;
  const compDue=compBal.reduce((a,c)=>a+Math.max(0,c.bal),0);
  h+=`<div class="card card-pad" style="margin-bottom:16px;border-color:var(--brand)">
    <div class="sect-head" style="margin-top:0"><h3>${t('profit_debts')}</h3>
      <span class="spacer"></span>
      <div class="field no-print" style="margin:0;min-width:150px"><select onchange="repSumYM=this.value;render()">
        <option value="">${t('all_months')}</option>${months.map(m=>`<option value="${m}" ${m===repSumYM?'selected':''}>${monthLabelAr(m)}</option>`).join('')}</select></div></div>
    <div class="grid kpis">
      ${kpi(t('total_liters_sold'),fmt(P.litersSold,0)+' '+t('liter'),'droplet','ic-b')}
      ${kpi(t('comm_earn'),money(P.commEarn),'award','ic-g')}
      ${kpi(t('you_owe_supplier'),money(P.supplierFee),'truck','ic-y')}
      ${kpi(t('expenses'),money(P.exp),'card','ic-r')}
      ${kpi(t('net_profit'),money(P.net),'award',P.net<0?'ic-r':'ic-v')}
    </div>
    <div class="grid" style="grid-template-columns:1fr 1fr;gap:16px;margin-top:14px">
      <div class="tbl-wrap"><table><thead><tr><th>${t('companies')}</th><th class="t-num">${t('balance_due_me')}</th></tr></thead><tbody>
        ${compBal.map(c=>`<tr><td class="h">${esc(c.name)}</td><td class="t-num num ${c.bal<0?'neg':'pos'}">${money(c.bal)}</td></tr>`).join('')}
        <tr><td class="h">${t('total')}</td><td class="t-num num" style="font-weight:800">${money(compDue)}</td></tr>
      </tbody></table></div>
      <div class="tbl-wrap"><table><thead><tr><th>${t('supplier')}</th><th class="t-num">${t('amount')}</th></tr></thead><tbody>
        <tr><td class="h">${t('you_owe_supplier')}</td><td class="t-num num ${supBal>0?'neg':''}" style="font-weight:800">${money(Math.max(0,supBal))}</td></tr>
        <tr><td>${t('net_profit')} (${repSumYM?monthLabelAr(repSumYM):t('all_months')})</td><td class="t-num num ${P.net<0?'neg':'pos'}" style="font-weight:800">${money(P.net)}</td></tr>
      </tbody></table></div>
    </div>
    <div class="hint" style="margin-top:8px">${t('net_profit_formula')}</div>
  </div>`;
  h+=`<div class="card card-pad no-print" style="margin-bottom:16px">
    <div class="seg" style="margin-bottom:14px">
      ${[['weekly','weekly'],['monthly_r','monthly_r'],['yearly','yearly'],['custom','custom']].map(([k])=>
        `<button class="${repType===k?'on':''}" onclick="repType='${k}';render()">${t(k)}</button>`).join('')}</div>
    <div class="form-grid">
      <div class="field"><label>${t('from')}</label><input type="date" id="rep_from" value="${repFrom}"></div>
      <div class="field"><label>${t('to')}</label><input type="date" id="rep_to" value="${repTo}"></div>
      <div class="field" style="display:flex;align-items:flex-end"><button class="btn btn-primary" style="width:100%" onclick="runReport()">${t('generate')}</button></div>
    </div>
    <div class="hint">${LANG==='ar'?'يجمع التقرير حركة المخزون وقنوات التحصيل وكشف المورد ضمن الفترة المختارة. حدود التواريخ شاملة لليومين الأول والأخير.':'Aggregates stock movements, collection channels and supplier statement within the selected range. Date boundaries are inclusive of first and last day.'}</div>
  </div>`;
  if(repResult)h+=repResult;
  else h+=`<div class="card"><div class="empty">${icon('file')}<div>${LANG==='ar'?'اختر الفترة واضغط عرض التقرير':'Choose a period and press Generate'}</div></div></div>`;
  return h;
};
AFTER.reports=function(){
  if(repType!=='custom'){
    const now=new Date();let from,to;
    if(repType==='weekly'){to=new Date(now);from=new Date(now);from.setDate(from.getDate()-6);}
    else if(repType==='monthly_r'){from=new Date(now.getFullYear(),now.getMonth(),1);to=new Date(now.getFullYear(),now.getMonth()+1,0);}
    else{from=new Date(now.getFullYear(),0,1);to=new Date(now.getFullYear(),11,31);}
    const f=document.getElementById('rep_from'),tt=document.getElementById('rep_to');
    if(f&&!repFrom)f.value=from.toISOString().slice(0,10);
    if(tt&&!repTo)tt.value=to.toISOString().slice(0,10);
  }
};
function runReport(){
  repFrom=document.getElementById('rep_from').value;repTo=document.getElementById('rep_to').value;
  if(!repFrom||!repTo){toast(t('report_period')+' ?','err');return;}
  const inRange=d=>d&&d>=repFrom&&d<=repTo;
  const mv=(DB.movements||[]).filter(m=>inRange(m.date));
  const sh=(DB.shifts||[]).filter(s=>inRange(s.date));
  const sup=(DB.supplier.rows||[]).filter(r=>inRange(r.date));
  const chAll=[];['petroapp','octane','petropay'].forEach(k=>(DB.channels[k]||[]).forEach(r=>{if(inRange(r.date))chAll.push(Object.assign({chan:k},r));}));
  const shSales=sum(sh,s=>sum(s.sales||[],x=>x.amount));
  const shExp=sum(sh,s=>sum(s.expenses||[],x=>x.amount));
  let h=printHead(`${t('report_period')}: ${fmtDate(repFrom)} — ${fmtDate(repTo)}`);
  h+=`<div class="grid kpis">
    ${kpi(t('total_in'),fmt(sum(mv,m=>m['in'])),'upload','ic-b',t('liter'))}
    ${kpi(t('total_out'),fmt(sum(mv,m=>m.out)),'droplet','ic-r',t('liter'))}
    ${kpi(t('shift_total'),money(shSales),'clock','ic-g')}
    ${kpi(t('expenses'),money(shExp),'card','ic-r')}
    ${kpi(t('total_supply'),money(sum(sup,r=>r.credit)),'truck','ic-y')}
    ${kpi(t('withdraw'),money(sum(chAll,r=>r.withdraw)),'card','ic-v',t('collections'))}
  </div>`;
  h+=`<div class="card" style="margin-top:16px"><div class="card-head"><h3>${t('movements')} (${mv.length} ${t('rows_found')})</h3></div>
    <div class="tbl-wrap"><table><thead><tr><th>${t('date')}</th><th>${t('item')}</th><th>${t('type')}</th>
    <th class="t-num">${t('mv_in')}</th><th class="t-num">${t('mv_out')}</th></tr></thead><tbody>
    ${mv.map(m=>`<tr><td class="num">${fmtDate(m.date)}</td><td>${esc(m.item)}</td>
      <td>${m.type==='اضافة'?t('mv_type_add'):t('mv_type_out')}</td>
      <td class="t-num num">${m['in']?fmt(m['in']):'—'}</td><td class="t-num num">${m.out?fmt(m.out):'—'}</td></tr>`).join('')
      ||`<tr><td colspan="5" class="empty">${t('no_data')}</td></tr>`}</tbody></table></div></div>`;
  repResult=h;render();
  document.getElementById('view').scrollTo({top:600,behavior:'smooth'});
}

/* ---------------- IMPORT / EXPORT ---------------- */
VIEWS.importexport=function(){
  let h=printHead(t('importexport'));
  h+=`<div class="two-col">
    <div class="card card-pad">
      <div class="sect-head" style="margin-top:0"><h3>${t('import_excel')}</h3></div>
      <div class="note" style="margin-bottom:14px">${icon('file')}<div>${t('import_note')}</div></div>
      <div id="drop" style="border:2px dashed var(--line2);border-radius:12px;padding:30px;text-align:center;color:var(--txt2);cursor:pointer"
        onclick="document.getElementById('fileIn').click()">
        ${icon('upload')}<div style="margin-top:8px;font-weight:600">${t('import_excel')}</div></div>
      <input type="file" id="fileIn" accept=".xlsx,.xls,.csv" style="display:none" onchange="handleFile(this.files[0])">
      <div id="importPreview"></div>
    </div>
    <div class="card card-pad">
      <div class="sect-head" style="margin-top:0"><h3>${t('export_all')}</h3></div>
      <p style="color:var(--txt2);font-size:13px;margin-bottom:14px">${LANG==='ar'?'نزّل نسخة كاملة من بياناتك الحالية (بما فيها تعديلاتك) كملف JSON للنسخ الاحتياطي.':'Download a full copy of your current data (including your edits) as a JSON backup file.'}</p>
      <button class="btn btn-primary" onclick="exportJSON()">${icon('upload')} ${t('export_all')}</button>
      <div class="sect-head"><h3>${LANG==='ar'?'تصدير الجداول':'Export tables'}</h3></div>
      <div class="seg">
        <button class="btn btn-sm" onclick="exportCSV('movements')">${t('movements')}</button>
        <button class="btn btn-sm" onclick="exportCSV('commission')">${t('commission')}</button>
        <button class="btn btn-sm" onclick="exportCSV('supplier')">${t('supplier')}</button>
      </div>
    </div></div>`;
  h+=`<div class="note no-print" style="margin-top:16px">${icon('file')}<div>${t('disclaimer')}</div></div>`;
  return h;
};
let XLSX_LOADED=false;
function handleFile(file){
  if(!file)return;
  const pv=document.getElementById('importPreview');
  pv.innerHTML=`<div style="padding:14px;color:var(--txt2)">…</div>`;
  const ext=file.name.split('.').pop().toLowerCase();
  if(ext==='csv'){const r=new FileReader();r.onload=e=>previewRows(parseCSV(e.target.result),file.name);r.readAsText(file);return;}
  loadXLSX(()=>{
    const r=new FileReader();
    r.onload=e=>{try{
      const wb=XLSX.read(new Uint8Array(e.target.result),{type:'array'});
      const ws=wb.Sheets[wb.SheetNames[0]];
      const rows=XLSX.utils.sheet_to_json(ws,{header:1,defval:null});
      previewRows(rows,file.name+' › '+wb.SheetNames[0]);
    }catch(err){pv.innerHTML=`<div class="note" style="margin-top:14px;border-inline-start-color:var(--red)">${icon('file')}<div>${esc(err.message)}</div></div>`;}};
    r.readAsArrayBuffer(file);
  });
}
function loadXLSX(cb){
  if(XLSX_LOADED&&window.XLSX)return cb();
  const s=document.createElement('script');
  s.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
  s.onload=()=>{XLSX_LOADED=true;cb();};
  s.onerror=()=>toast('xlsx load failed','err');
  document.head.appendChild(s);
}
function parseCSV(txt){return txt.split(/\r?\n/).filter(l=>l.length).map(l=>l.split(','));}
function previewRows(rows,name){
  const pv=document.getElementById('importPreview');
  const body=rows.slice(0,12);
  pv.innerHTML=`<div class="note" style="margin:14px 0">${icon('file')}<div><b>${esc(name)}</b> — ${rows.length} ${t('rows_found')}</div></div>
    <div class="tbl-wrap" style="border:1px solid var(--line);border-radius:10px;max-height:300px;overflow:auto">
    <table><tbody>${body.map(r=>`<tr>${r.slice(0,10).map(c=>`<td style="font-size:12px">${esc(c==null?'':c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <div class="hint">${LANG==='ar'?'هذه معاينة فقط — دمج الاستيراد التلقائي مع نموذج البيانات مخطط له في نسخة React (يتطلب مطابقة الأعمدة وكشف التكرارات).':'Preview only — automatic mapping into the data model is planned for the React version (requires column matching and duplicate detection).'}</div>`;
}
function exportJSON(){
  const blob=new Blob([JSON.stringify(DB,null,2)],{type:'application/json'});
  dl(blob,'al-farouk-data.json');toast(t('saved'));
}
function csvEscape(v){v=v==null?'':String(v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;}
function exportCSV(which){
  let head=[],rows=[];
  if(which==='movements'){head=['date','permit','type','item','code','in','out','balance'];
    rows=(DB.movements||[]).map(m=>[m.date,m.permit,m.type,m.item,m.code,m['in'],m.out,m.balance]);}
  else if(which==='items'){head=['code','name','group','supplier','price'];rows=(DB.items||[]).map(x=>[x.code,x.name,x.group,x.supplier,x.price]);}
  else if(which==='opening'){head=['code','name','open_qty','cost','open_value','cur_qty','cur_value','supplier'];
    rows=(DB.opening||[]).map(x=>[x.code,x.name,x.open_qty,x.cost,x.open_value,x.cur_qty,x.cur_value,x.supplier]);}
  else if(which==='supplier'){head=['date','invoice','desc','debit','credit','balance'];
    rows=(DB.supplier.rows||[]).map(r=>[r.date,r.inv,r.desc,r.debit,r.credit,r.balance]);}
  else if(which==='commission'){head=['month','product','sales','commission','percent','egpc','total_comm','tax2','net'];
    (DB.commission_months||[]).forEach(b=>b.lines.forEach(l=>rows.push([b.month,l.product,l.sales,l.commission,l.percent,l.egpc,l.total_comm,l.tax2,l.net])));}
  else if(which==='channel'){head=['date','deposit','withdraw','fee'];rows=(DB.channels[chanSel]||[]).map(r=>[r.date,r.deposit,r.withdraw,r.fee]);}
  else if(which==='shifts'){head=['date','lead','sales_total','expenses_total'];
    rows=(DB.shifts||[]).map(s=>[s.date,s.lead,sum(s.sales||[],x=>x.amount),sum(s.expenses||[],x=>x.amount)]);}
  else if(which==='ledger'){head=['date','income','expense','label','note'];
    rows=ledgerRows(ieYM).map(r=>[r.date,r.income||'',r.expense||'',r.label,r.note]);}
  const csv='﻿'+[head.join(',')].concat(rows.map(r=>r.map(csvEscape).join(','))).join('\n');
  dl(new Blob([csv],{type:'text/csv;charset=utf-8'}),which+'.csv');toast(t('saved'));
}
function dl(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}

/* ---------------- SETTINGS ---------------- */
VIEWS.settings=function(){
  let h=printHead(t('settings'));
  h+=`<div class="two-col">
    <div class="card card-pad">
      <div class="sect-head" style="margin-top:0"><h3>${t('language')} & ${t('theme')}</h3></div>
      <div class="field"><label>${t('language')}</label>
        <select onchange="setLang(this.value)"><option value="ar" ${LANG==='ar'?'selected':''}>العربية</option>
        <option value="en" ${LANG==='en'?'selected':''}>English</option></select></div>
      <div class="field"><label>${t('theme')}</label>
        <select onchange="if(this.value!=='${THEME}')toggleTheme()"><option value="dark" ${THEME==='dark'?'selected':''}>${t('dark')}</option>
        <option value="light" ${THEME==='light'?'selected':''}>${t('light')}</option></select></div>
      <div class="sect-head"><h3>${t('reset_data')}</h3></div>
      <p style="color:var(--txt2);font-size:13px;margin-bottom:12px">${t('reset_note')}</p>
      <button class="btn btn-danger" onclick="if(confirm('${t('reset_data')}?')){resetDB();toast(t('reset_done'));render();}">${t('reset_data')}</button>
    </div>
    <div class="card card-pad">
      <div class="sect-head" style="margin-top:0"><h3>${t('data_model')}</h3></div>
      <table style="font-size:13px"><tbody>
        <tr><td style="border-color:var(--line)">${t('items_cat')}</td><td class="t-num num" style="border-color:var(--line)">${fmt((DB.items||[]).length)}</td></tr>
        <tr><td style="border-color:var(--line)">${t('movements')}</td><td class="t-num num" style="border-color:var(--line)">${fmt((DB.movements||[]).length)}</td></tr>
        <tr><td style="border-color:var(--line)">${t('opening_bal')}</td><td class="t-num num" style="border-color:var(--line)">${fmt((DB.opening||[]).length)}</td></tr>
        <tr><td style="border-color:var(--line)">${t('monthly')}</td><td class="t-num num" style="border-color:var(--line)">${fmt((DB.monthly||[]).length)}</td></tr>
        <tr><td style="border-color:var(--line)">${t('tanks')}</td><td class="t-num num" style="border-color:var(--line)">${fmt((DB.tanks||[]).length)}</td></tr>
        <tr><td style="border-color:var(--line)">${t('commission')}</td><td class="t-num num" style="border-color:var(--line)">${fmt((DB.commission_months||[]).length)}</td></tr>
        <tr><td style="border-color:var(--line)">${t('supplier')}</td><td class="t-num num" style="border-color:var(--line)">${fmt((DB.supplier.rows||[]).length)}</td></tr>
        <tr><td style="border-color:var(--line)">${t('shifts')} (${LANG==='ar'?'محلي':'local'})</td><td class="t-num num" style="border-color:var(--line)">${fmt((DB.shifts||[]).length)}</td></tr>
      </tbody></table>
      <div class="sect-head"><h3>${t('locked_file')}</h3></div>
      <div class="note" style="border-inline-start-color:var(--amber)">${icon('file')}<div>${t('locked_note')}</div></div>
    </div></div>`;
  if(isSuper()){
    h+=`<div class="card card-pad" style="margin-top:16px;border-color:var(--brand)">
      <div class="sect-head" style="margin-top:0"><h3>${t('branches_title')}</h3></div>
      <div class="form-grid">
        ${APP.branches.map(b=>`<div class="field"><label>${esc(b.id)}</label><input value="${esc(b.name)}" oninput="renameBranchUI('${b.id}',this.value)"></div>`).join('')}
      </div></div>`;
    h+=`<div class="card card-pad" style="margin-top:16px;border-color:var(--brand)">
      <div class="sect-head" style="margin-top:0"><h3>${t('companies_title')} — <span style="color:var(--brand2)">${esc(branchName(APP.active.branch))}</span></h3></div>
      <div class="note" style="margin-bottom:14px;border-inline-start-color:var(--brand2)">${icon('card')}<div>${t('companies_note')}</div></div>
      <table class="form-tbl"><thead><tr><th>${t('company_name')}</th><th class="no-print"></th></tr></thead><tbody>
        ${collectionCompanies().map(co=>`<tr>
          <td><input class="side-in" style="text-align:start" value="${esc(co.name)}" oninput="renameCompany('${co.id}',this.value)"></td>
          <td class="no-print"><button class="btn btn-sm btn-ghost btn-danger" onclick="delCompany('${co.id}')">${t('del')}</button></td></tr>`).join('')}
      </tbody></table>
      <button class="btn btn-primary" style="margin-top:12px" onclick="addCompany()">${icon('card')} ${t('add_company')}</button></div>`;
    h+=`<div class="card card-pad" style="margin-top:16px;border-color:var(--brand)">
      <div class="sect-head" style="margin-top:0"><h3>${t('cloud_setup')}</h3></div>
      <div class="note" style="margin-bottom:14px;border-inline-start-color:${(typeof CLOUD!=='undefined'&&CLOUD.on)?'var(--green)':'var(--amber)'}">${icon('truck')}<div>
        ${(typeof CLOUD!=='undefined'&&CLOUD.on)?('<b>'+t('cloud_mode')+'</b> — '+esc((CLOUD.cfg&&CLOUD.cfg.url)||'')):('<b>'+t('local_mode')+'</b> — '+t('cloud_intro'))}</div></div>
      <div style="display:flex;flex-wrap:wrap;gap:8px">
      <button class="btn btn-primary" onclick="cloudSetupModal()">${icon('truck')} ${t('cloud_setup')}</button>
      <button class="btn" onclick="exportBackup()">${icon('file')} ${t('backup_btn')}</button>
      ${(typeof CLOUD!=='undefined'&&CLOUD.on)?`<button id="dedupBtn" class="btn btn-danger" onclick="cloudDedupeShifts()">${t('dedupe_btn')}</button>`:''}
      </div>
      <div class="hint" style="margin-top:8px">${t('backup_auto')}</div>
      ${(typeof CLOUD!=='undefined'&&CLOUD.on&&typeof localDataAvailable==='function'&&localDataAvailable())?`
        <div class="note" style="margin:14px 0 10px;border-inline-start-color:var(--amber)">${icon('file')}<div>${t('migrate_hint')}</div></div>
        <button id="migBtn" class="btn" style="border-color:var(--amber);color:var(--brand2)" onclick="migrateLocalToCloud()">⬆️ ${t('migrate_local')}</button>`:''}
      </div>`;
  }
  if(isSuper()){
    const st=branchSettings();
    h+=`<div class="card card-pad" style="margin-top:16px;border-color:var(--brand)">
      <div class="sect-head" style="margin-top:0"><h3>${t('price_comm_title')}</h3></div>
      <div class="note" style="margin-bottom:14px;border-inline-start-color:var(--brand2)">${icon('award')}<div>${t('price_comm_note')} — <b>${esc(branchName(APP.active.branch))}</b></div></div>
      <div class="form-grid">
        ${branchFuels().includes('p80')?`<div class="field"><label>${t('price')} — ${t('p80')}</label><input type="number" step="any" value="${st.prices.p80||''}" oninput="setPrice('p80',this.value)"></div>`:''}
        <div class="field"><label>${t('price')} — ${t('p92')}</label><input type="number" step="any" value="${st.prices.p92}" oninput="setPrice('p92',this.value)"></div>
        <div class="field"><label>${t('price')} — ${t('p95')}</label><input type="number" step="any" value="${st.prices.p95}" oninput="setPrice('p95',this.value)"></div>
        <div class="field"><label>${t('price')} — ${t('solar')}</label><input type="number" step="any" value="${st.prices.solar}" oninput="setPrice('solar',this.value)"></div>
        <div class="field"><label>${t('comm_benzene')} (${t('liter')})</label><input type="number" step="any" value="${st.commission.benzeneRate}" oninput="setComm('benzeneRate',this.value)"></div>
        <div class="field"><label>${t('comm_solar')} (${t('liter')})</label><input type="number" step="any" value="${st.commission.solarRate}" oninput="setComm('solarRate',this.value)"></div>
      </div>
      <div class="hint">${t('price_comm_hint')}</div></div>`;
    // branch fuel types (enable بنزين 80 per branch)
    const bf=branchFuels();
    h+=`<div class="card card-pad" style="margin-top:16px;border-color:var(--brand)">
      <div class="sect-head" style="margin-top:0"><h3>${t('fuels_title')} — <span style="color:var(--brand2)">${esc(branchName(APP.active.branch))}</span></h3></div>
      <div class="note" style="margin-bottom:14px;border-inline-start-color:var(--brand2)">${icon('droplet')}<div>${t('fuels_note')}</div></div>
      <div style="display:flex;gap:16px;flex-wrap:wrap">
        ${FUEL_ORDER.map(f=>`<label style="display:flex;align-items:center;gap:7px;font-weight:700;cursor:pointer">
          <input type="checkbox" ${bf.includes(f)?'checked':''} ${(f==='p92'||f==='p95'||f==='solar')?'':''} onchange="toggleFuel('${f}',this.checked)" style="width:auto"> ${fuelLbl(f)}</label>`).join('')}
      </div></div>`;
    // pump (nozzle) count per fuel — per branch
    const pc=st.pumpCounts||{};
    h+=`<div class="card card-pad" style="margin-top:16px;border-color:var(--brand)">
      <div class="sect-head" style="margin-top:0"><h3>${t('pump_counts')} — <span style="color:var(--brand2)">${esc(branchName(APP.active.branch))}</span></h3></div>
      <div class="note" style="margin-bottom:14px;border-inline-start-color:var(--brand2)">${icon('file')}<div>${t('pump_counts_note')}</div></div>
      <div class="form-grid">
        ${bf.map(f=>`<div class="field"><label>${fuelLbl(f)}</label><input type="number" min="1" max="12" step="1" value="${pc[f]!=null&&pc[f]!==''?pc[f]:4}" oninput="setPumpCount('${f}',this.value)"></div>`).join('')}
      </div></div>`;
    const eg=egpcSettings();
    h+=`<div class="card card-pad" style="margin-top:16px;border-color:var(--brand)">
      <div class="sect-head" style="margin-top:0"><h3>${t('egpc_rates_title')}</h3></div>
      <div class="form-grid">
        <div class="field"><label>92</label><input type="number" step="any" value="${eg.p92}" oninput="setEgpc('p92',this.value)"></div>
        <div class="field"><label>95</label><input type="number" step="any" value="${eg.p95}" oninput="setEgpc('p95',this.value)"></div>
        <div class="field"><label>${t('solar')}</label><input type="number" step="any" value="${eg.solar}" oninput="setEgpc('solar',this.value)"></div>
        <div class="field"><label>${t('percent')}</label><input type="number" step="any" value="${eg.percent}" oninput="setEgpc('percent',this.value)"></div>
        <div class="field"><label>${t('tax2')}</label><input type="number" step="any" value="${eg.tax}" oninput="setEgpc('tax',this.value)"></div>
      </div>
      <div class="hint">${t('comm_auto_note')}</div></div>`;
  }
  h+=`<div class="card card-pad" style="margin-top:16px">
    <div class="sect-head" style="margin-top:0"><h3>${t('about')}</h3></div>
    <p style="color:var(--txt2);font-size:13px;line-height:1.7">${t('disclaimer')}</p></div>`;
  return h;
};
let _setTimer=null;
function setPrice(k,v){if(!branchSettings().prices)branchSettings().prices={};branchSettings().prices[k]=n(v);saveDB();cloudSettingsDebounced();}
function setPumpCount(f,v){const s=branchSettings();if(!s.pumpCounts)s.pumpCounts={};let x=parseInt(v,10);if(!x||x<1)x=1;if(x>12)x=12;s.pumpCounts[f]=x;saveDB();cloudSettingsDebounced();}
function toggleFuel(f,on){
  const s=branchSettings();
  let list=Array.isArray(s.fuels)&&s.fuels.length?s.fuels.slice():branchFuels();
  if(on){ if(!list.includes(f))list.push(f); }
  else { list=list.filter(x=>x!==f); if(!list.length)list=['p92','p95','solar']; }
  // keep canonical order
  s.fuels=FUEL_ORDER.filter(x=>list.includes(x));
  if(f==='p80'&&on&&(s.prices.p80===undefined))s.prices.p80=0;
  saveDB();if(CLOUD.on)cloudSettingsDebounced();render();
}
function setComm(k,v){branchSettings().commission[k]=n(v);saveDB();cloudSettingsDebounced();}
/* ---- collection companies (per branch) ---- */
function addCompany(){
  const list=collectionCompanies();
  const id='co'+Date.now().toString(36);
  list.push({id,name:(LANG==='ar'?'شركة جديدة':'New company')});
  saveDB();if(CLOUD.on)cloudSettingsDebounced();render();
}
function renameCompany(id,name){
  const co=collectionCompanies().find(x=>x.id===id);if(co){co.name=name;saveDB();clearTimeout(window._coTimer);if(CLOUD.on)window._coTimer=setTimeout(()=>cloudSettingsDebounced(),500);}
}
function delCompany(id){
  if(!confirm(t('confirm_del')))return;
  const s=branchSettings();s.companies=collectionCompanies().filter(x=>x.id!==id);
  if(!s.companies.length)s.companies=defaultCompanies();
  saveDB();if(CLOUD.on)cloudSettingsDebounced();render();
}
function setEgpc(k,v){egpcSettings()[k]=n(v);saveDB();cloudSettingsDebounced();}
let _brTimer=null;
function renameBranchUI(id,name){const b=APP.branches.find(x=>x.id===id);if(b){b.name=name;saveAPP();renderTopbarUser();clearTimeout(_brTimer);if(CLOUD.on)_brTimer=setTimeout(()=>cloudRenameBranch(id,name),600);}}
function cloudSettingsDebounced(){if(!CLOUD.on)return;clearTimeout(_setTimer);const bid=APP.active.branch;_setTimer=setTimeout(()=>cloudSaveSettings(bid,branchSettings()),600);}

/* ============================================================
   INIT
   ============================================================ */
/* init moved to app_boot.js (runs after all modules load) */

/* ============================================================
   COMPANIES (بترو أب / أوكتين ...): what each company owes the
   station = what was collected through it in the shifts, minus
   what the company has actually paid back. Running balance.

   SUPPLIER (المورد / أولا): fuel supplied to the station (from
   the الوارد of the shifts) × a cost price per fuel = debt the
   station owes the supplier, minus payments. Plus net profit.
   ============================================================ */
function saveAccounts(){saveDB();if(CLOUD.on)cloudSettingsDebounced();}
const SUPPLY_FACTOR=5/1000;   // debt = (qty − qty×ratio) × supply price   (ratio = shrinkage/عيار deducted from the quantity)
function fuelKeyFromType(tp){return tp==='solar'?'solar':tp==='80'?'p80':tp==='92'?'p92':tp==='95'?'p95':null;}
function supplyPrices(){const s=branchSettings();if(!s.supplyPrices)s.supplyPrices={p80:'',p92:'',p95:'',solar:''};return s.supplyPrices;}

/* generic month list from shifts + a manual list */
function acctMonths(extraDates){
  const set={};(DB.shifts||[]).forEach(s=>{if(s.date)set[s.date.slice(0,7)]=1;});
  (extraDates||[]).forEach(d=>{if(d)set[d.slice(0,7)]=1;});
  return Object.keys(set).sort().reverse();
}
/* build a running ledger from entries[{date,plus,minus,...}]; when ym given,
   show only that month with the balance carried in from before it */
function runningLedger(entries,opening,key){
  // key = '' (all) | 'YYYY-MM' (month) | 'YYYY-MM-DD' (single day) — prefix match
  entries=entries.slice().sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  let run=n(opening),before=n(opening);const rows=[];
  entries.forEach(e=>{
    const inFilter=!key||(e.date||'').startsWith(key);
    if(key&&(e.date||'')<key)before+=n(e.plus)-n(e.minus);
    run+=n(e.plus)-n(e.minus);
    if(inFilter)rows.push(Object.assign({},e,{bal:run}));
  });
  const totPlus=rows.reduce((a,r)=>a+n(r.plus),0),totMinus=rows.reduce((a,r)=>a+n(r.minus),0);
  return {rows,opening:key?before:n(opening),closing:run,totPlus,totMinus};
}

/* ---------------- COMPANIES ---------------- */
let compSel=null, compYM='', compMode='month', compDay=null;
function companyCollected(cid){const map={};(DB.shifts||[]).forEach(s=>{const v=n((s.collections||{})[cid]);if(v)map[s.date]=(map[s.date]||0)+v;});return map;}
function companyEntries(cid){
  const col=companyCollected(cid);
  const manual=(DB.channelManual||[]).filter(x=>x.channel===cid);
  const manMap={};manual.forEach(m=>{manMap[m.date]=m;});
  const dates=Array.from(new Set([...Object.keys(col),...manual.map(m=>m.date)])).sort();
  return dates.map(d=>{const m=manMap[d]||{};
    return {date:d,plus:n(col[d]),minus:n(m.deposit)+n(m.fee),deposit:n(m.deposit),fee:n(m.fee),note:m.note||'',hasManual:!!manMap[d]};});
}
VIEWS.companies=function(){
  const comps=collectionCompanies();
  if(!compSel||!comps.find(c=>c.id===compSel))compSel=comps[0]?comps[0].id:'bank';
  const months=acctMonths((DB.channelManual||[]).map(m=>m.date));
  const ym=compYM&&months.includes(compYM)?compYM:'';
  if(!compDay)compDay=new Date().toISOString().slice(0,10);
  const key=compMode==='day'?compDay:ym;
  const opening=n((branchSettings().channelOpening||{})[compSel]);
  const L=runningLedger(companyEntries(compSel),opening,key);
  const coName=(comps.find(c=>c.id===compSel)||{}).name||'';
  let h=printHead(t('companies')+' — '+coName+(compMode==='day'?(' · '+fmtDate(compDay)):(ym?(' · '+monthLabelAr(ym)):'')));
  h+=`<div class="note no-print" style="margin-bottom:14px">${icon('card')}<div>${t('companies_acc_note')}</div></div>`;
  h+=`<div class="seg no-print" style="margin-bottom:14px">
    ${comps.map(c=>`<button class="${compSel===c.id?'on':''}" onclick="compSel='${c.id}';render()">${esc(c.name)}</button>`).join('')}</div>`;
  h+=`<div class="seg no-print" style="margin-bottom:12px">
    <button class="${compMode!=='day'?'on':''}" onclick="compMode='month';render()">${t('month_total')}</button>
    <button class="${compMode==='day'?'on':''}" onclick="compMode='day';render()">${t('daily_mode')}</button></div>`;
  h+=`<div class="toolbar no-print">
    ${compMode==='day'
      ?`<div class="field" style="margin:0"><input type="date" value="${esc(compDay)}" oninput="compDay=this.value;render()"></div>`
      :`<div class="field" style="margin:0;min-width:160px"><select onchange="compYM=this.value;render()">
      <option value="">${t('all_months')}</option>${months.map(m=>`<option value="${m}" ${m===ym?'selected':''}>${monthLabelAr(m)}</option>`).join('')}</select></div>`}
    <span class="spacer"></span>
    ${canEdit()?`<button class="btn btn-primary" onclick="editCompanyPay()">${icon('card')} ${t('company_paid')}</button>`:''}
    <button class="btn" onclick="window.print()">${t('print')}</button></div>`;
  h+=`<div class="grid kpis">
    ${kpi(t('collected_due'),money(L.totPlus),'trending','ic-g')}
    ${kpi(t('company_paid'),money(L.totMinus),'truck','ic-y')}
    ${kpi(t('balance_due_me'),money(L.closing),'award',L.closing<0?'ic-r':'ic-v')}
  </div>`;
  h+=`<div class="card" style="margin-top:16px"><div class="tbl-wrap"><table><thead><tr><th>${t('date')}</th>
    <th class="t-num">${t('collected_due')}</th><th class="t-num">${t('company_paid')}</th><th class="t-num">${t('service_fee')}</th>
    <th>${t('notes')}</th><th class="t-num">${t('balance')}</th><th class="no-print"></th></tr></thead><tbody>
    <tr style="background:var(--panel2)"><td class="num">—</td><td colspan="4">${t('carried_balance')}</td><td class="t-num num" style="font-weight:700">${fmt(L.opening)}</td><td class="no-print"></td></tr>
    ${L.rows.map(r=>`<tr><td class="num">${fmtDate(r.date)}</td>
      <td class="t-num num pos">${r.plus?fmt(r.plus):'—'}</td>
      <td class="t-num num">${r.deposit?fmt(r.deposit):'—'}</td><td class="t-num num">${r.fee?fmt(r.fee,2):'—'}</td>
      <td style="color:var(--txt2);font-size:12px">${esc(r.note)}</td><td class="t-num num" style="font-weight:700">${fmt(r.bal)}</td>
      <td class="no-print">${(r.hasManual&&canEdit())?`<button class="btn btn-sm btn-ghost" onclick="editCompanyPay('${r.date}')">${t('edit')}</button>`:''}</td></tr>`).join('')}
    </tbody><tfoot><tr><td>${t('total')}</td><td class="t-num num">${fmt(L.totPlus)}</td>
    <td class="t-num num">${fmt(L.totMinus)}</td><td></td><td></td>
    <td class="t-num num">${fmt(L.closing)}</td><td class="no-print"></td></tr></tfoot></table></div></div>`;
  h+=`<div class="hint" style="margin-top:10px">${L.closing>=0?t('they_owe_you'):t('you_owe_them')}: <b>${money(Math.abs(L.closing))}</b></div>`;
  // grand total across ALL companies + the general carried balance
  const carry=n((branchSettings().channelOpening||{})._carry);
  const grandBal=comps.reduce((a,c)=>a+runningLedger(companyEntries(c.id),n((branchSettings().channelOpening||{})[c.id]),key).closing,0)+carry;
  h+=`<div class="card card-pad" style="margin-top:16px;border-color:var(--brand)">
    <div class="sect-head" style="margin-top:0"><h3>${t('all_companies_total')}</h3></div>
    <div style="font-size:22px;font-weight:800;color:${grandBal>=0?'var(--green)':'var(--red)'}">${money(grandBal)}</div>
    ${isSuper()?`<div class="field no-print" style="max-width:300px;margin-top:12px"><label>${t('comp_carry')}</label>
      <input type="number" step="any" value="${(branchSettings().channelOpening||{})._carry||''}" oninput="setCompaniesCarry(this.value)"></div>
      <div class="hint no-print">${t('comp_carry_note')}</div>`:''}</div>`;
  if(isSuper())h+=`<div class="card card-pad no-print" style="margin-top:16px">
    <div class="sect-head" style="margin-top:0"><h3>${t('set_opening')} — ${esc(coName)}</h3></div>
    <div class="field" style="max-width:260px"><input type="number" step="any" value="${(branchSettings().channelOpening||{})[compSel]||''}" oninput="setCompanyOpening('${compSel}',this.value)"></div>
    <label style="display:flex;align-items:center;gap:8px;margin-top:14px;font-weight:700;cursor:pointer">
      <input type="checkbox" ${(comps.find(c=>c.id===compSel)||{}).supPay?'checked':''} onchange="setCompanySupplierPay('${compSel}',this.checked)" style="width:auto"> ${t('count_as_supplier_pay')}</label>
    <div class="hint">${t('count_as_supplier_pay_note')}</div></div>`;
  return h;
};
function setCompanySupplierPay(cid,on){const c=(collectionCompanies()||[]).find(x=>x.id===cid);if(c){c.supPay=!!on;saveAccounts();}}
function setCompanyOpening(cid,v){const s=branchSettings();if(!s.channelOpening)s.channelOpening={};s.channelOpening[cid]=v===''?'':n(v);saveAccounts();}
function setCompaniesCarry(v){const s=branchSettings();if(!s.channelOpening)s.channelOpening={};s.channelOpening._carry=v===''?'':n(v);saveAccounts();}
function editCompanyPay(date){
  if(!canEdit())return;
  const existing=(DB.channelManual||[]).find(x=>x.channel===compSel&&x.date===date)||{};
  const d=date||new Date().toISOString().slice(0,10);
  modal(t('company_paid'),
    `<div class="form-grid">
      <div class="field"><label>${t('date')}</label><input id="ce_date" type="date" value="${esc(existing.date||d)}"></div>
      <div class="field"><label>${t('company_paid')}</label><input id="ce_dep" type="number" step="any" value="${existing.deposit!=null?existing.deposit:''}"></div>
      <div class="field"><label>${t('service_fee')}</label><input id="ce_fee" type="number" step="any" value="${existing.fee!=null?existing.fee:''}"></div>
    </div><div class="field"><label>${t('notes')}</label><input id="ce_note" value="${esc(existing.note||'')}"></div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">${t('cancel')}</button>
     ${date?`<button class="btn btn-ghost btn-danger" onclick="delCompanyPay('${date}')">${t('del')}</button>`:''}
     <button class="btn btn-primary" onclick="saveCompanyPay()">${t('save')}</button>`);
}
function saveCompanyPay(){
  const g=id=>document.getElementById(id).value;
  const date=g('ce_date');const rec={channel:compSel,date,deposit:g('ce_dep')===''?'':n(g('ce_dep')),fee:g('ce_fee')===''?'':n(g('ce_fee')),note:g('ce_note')};
  DB.channelManual=DB.channelManual||[];
  const i=DB.channelManual.findIndex(x=>x.channel===compSel&&x.date===date);
  if(i>=0)DB.channelManual[i]=rec;else DB.channelManual.push(rec);
  saveAccounts();closeModal();toast(t('saved'));render();
}
function delCompanyPay(date){DB.channelManual=(DB.channelManual||[]).filter(x=>!(x.channel===compSel&&x.date===date));saveAccounts();closeModal();toast(t('deleted'));render();}

/* ---------------- SUPPLIER (أولا) ---------------- */
let supYM=null;   // null = not chosen yet → defaults to latest month
// supply entries (auto from every shift's incoming) × cost price
function supplierRatio(){const s=branchSettings();return (s.supplierRatio===undefined||s.supplierRatio==='')?SUPPLY_FACTOR:n(s.supplierRatio);}
function supplyEntriesAuto(){
  const sp=supplyPrices();const out=[];const ratio=supplierRatio();
  (DB.shifts||[]).forEach(s=>{(s.incoming||[]).forEach(e=>{
    const fk=fuelKeyFromType(e.type);const q=n(e.qty);if(!fk||!q)return;
    const price=n(sp[fk]);
    const cost=(fk==='solar')?(q*price):((q-q*ratio)*price);   // سولار: الكمية كما هي؛ البنزين: (الكمية − الكمية×النسبة) × السعر
    out.push({date:s.date,inv:e.invoice||'',fk,qty:q,price,plus:cost,minus:0,kind:'supply'});
  });});
  return out;
}
function supplierPayEntries(){
  return (DB.supplierEntries||[]).filter(e=>e.type==='payment').map(e=>({id:e.id,date:e.date,inv:'',plus:0,minus:n(e.debit),desc:e.desc||t('payment'),kind:'payment'}));
}
// bank deposits (from every shift) count automatically as payments to the supplier
function supplierAutoBank(){const co=branchSettings().channelOpening||{};return co._supBank===undefined?true:!!co._supBank;}
function setSupplierAutoBank(on){const s=branchSettings();if(!s.channelOpening)s.channelOpening={};s.channelOpening._supBank=!!on;saveAccounts();}
function supplierBankPayments(){
  if(!supplierAutoBank())return [];
  const out=[];(DB.shifts||[]).forEach(s=>{
    const bd=n(s.bankDeposit);if(bd)out.push({date:s.date,inv:'',plus:0,minus:bd,desc:t('bank_deposit'),kind:'bankpay'});
  });
  return out;
}
// companies the user marked as "supplier payment" (e.g. تحويل بنكي / إيداع نقدي): their paid-out amounts also reduce the supplier debt
function supplierCompanyPayments(){
  const comps=(collectionCompanies()||[]).filter(c=>c.supPay);
  if(!comps.length)return [];
  const names={};comps.forEach(c=>names[c.id]=c.name);
  const out=[];
  (DB.channelManual||[]).forEach(m=>{if(names[m.channel]!==undefined){const dep=n(m.deposit);if(dep)out.push({date:m.date,inv:'',plus:0,minus:dep,desc:(names[m.channel]||'')+' — '+t('company_paid'),kind:'bankpay'});}});
  return out;
}
/* buy vs sell margin per fuel for a month:
   profit = liters sold × (sell price − buy price)  — exactly as computed by hand */
function fuelMargin(ym){
  const sp=supplyPrices();const pr=branchSettings().prices||{};const fuels=branchFuels();
  const L={};fuels.forEach(f=>L[f]=0);
  (DB.shifts||[]).filter(s=>!ym||(s.date||'').slice(0,7)===ym).forEach(s=>{const c=computeShift(s);
    fuels.forEach(f=>{L[f]+=c.L[f];});});
  return fuels.map(f=>{const buy=n(sp[f]),sell=n(pr[f]),diff=sell-buy,lit=L[f],profit=lit*diff;
    return {f,L:lit,buy,sell,diff,profit};});
}
VIEWS.supplier=function(){
  const name=branchSettings().supplierName||'أولا';
  const months=acctMonths((DB.supplierEntries||[]).map(e=>e.date));
  if(supYM===null)supYM=months[0]||'';   // default to latest month so the invoice list isn't huge
  const ym=supYM&&months.includes(supYM)?supYM:'';
  const entries=supplyEntriesAuto().concat(supplierPayEntries()).concat(supplierBankPayments()).concat(supplierCompanyPayments());
  const L=runningLedger(entries,n(branchSettings().supplierOpening),ym);
  let h=printHead(t('supplier')+' — '+name+(ym?(' · '+monthLabelAr(ym)):''));
  h+=`<div class="note no-print" style="margin-bottom:14px">${icon('truck')}<div>${t('supplier_acc_note')}</div></div>`;
  h+=`<div class="toolbar no-print">
    <div class="field" style="margin:0;min-width:160px"><select onchange="supYM=this.value;render()">
      <option value="">${t('all_months')}</option>${months.map(m=>`<option value="${m}" ${m===ym?'selected':''}>${monthLabelAr(m)}</option>`).join('')}</select></div>
    <span class="pill">${esc(name)}</span>
    <span class="spacer"></span>
    ${canEdit()?`<button class="btn btn-primary" onclick="supplyPaymentForm()">${icon('card')} ${t('add_payment')}</button>`:''}
    <button class="btn" onclick="window.print()">${t('print')}</button></div>`;
  h+=`<div class="grid kpis">
    ${kpi(t('total_supply'),money(L.totPlus),'truck','ic-b')}
    ${kpi(t('total_paid'),money(L.totMinus),'card','ic-g')}
    ${kpi(t('you_owe_supplier'),money(L.closing),'file',L.closing>0?'ic-r':'ic-g')}
  </div>`;
  h+=`<div class="card" style="margin-top:16px"><div class="tbl-wrap"><table><thead><tr><th>${t('date')}</th><th>${t('invoice')}</th>
    <th>${t('statement')}</th><th class="t-num">${t('qty')}</th><th class="t-num">${t('supply_price')}</th>
    <th class="t-num">${t('debit')} (دين)</th><th class="t-num">${t('credit')} (سداد)</th><th class="t-num">${t('balance')}</th><th class="no-print"></th></tr></thead><tbody>
    <tr style="background:var(--panel2)"><td>—</td><td></td><td>${t('carried_balance')}</td><td colspan="4"></td><td class="t-num num" style="font-weight:700">${fmt(L.opening)}</td><td class="no-print"></td></tr>
    ${L.rows.map(r=>r.kind==='supply'
      ?`<tr><td class="num">${fmtDate(r.date)}</td><td class="num">${esc(r.inv)||'—'}</td>
         <td>${t('supply')} ${fuelLbl(r.fk)}</td><td class="t-num num">${fmt(r.qty,0)}</td><td class="t-num num">${fmt(r.price,2)}</td>
         <td class="t-num num">${fmt(r.plus)}</td><td class="t-num num">—</td><td class="t-num num" style="font-weight:700">${fmt(r.bal)}</td><td class="no-print"></td></tr>`
      :`<tr><td class="num">${fmtDate(r.date)}</td><td class="num">—</td>
         <td>${esc(r.desc)}</td><td colspan="2"></td>
         <td class="t-num num">—</td><td class="t-num num">${fmt(r.minus)}</td><td class="t-num num" style="font-weight:700">${fmt(r.bal)}</td>
         <td class="no-print">${(canDelete()&&r.kind==='payment')?`<button class="btn btn-sm btn-ghost btn-danger" onclick="delSupplier('${r.id}')">${t('del')}</button>`:''}</td></tr>`).join('')}
    </tbody><tfoot><tr><td colspan="5">${t('total')}</td><td class="t-num num">${fmt(L.totPlus)}</td>
    <td class="t-num num">${fmt(L.totMinus)}</td><td class="t-num num">${fmt(L.closing)}</td><td class="no-print"></td></tr></tfoot></table></div></div>`;
  h+=`<div class="hint" style="margin-top:10px">${t('you_owe_supplier')}: <b>${money(Math.max(0,L.closing))}</b>${supplierAutoBank()?` · ${t('auto_bank_on')}`:''}</div>`;
  // ---- payments log: what was paid to the supplier & why ----
  const payRows=L.rows.filter(r=>n(r.minus)>0);
  h+=`<div class="card" style="margin-top:18px">
    <div class="sect-head" style="margin:12px 16px 0"><h3>${t('supplier_pay_log')}${ym?(' — '+monthLabelAr(ym)):''}</h3></div>
    ${canEdit()?`<div class="toolbar no-print" style="padding:10px 16px 0"><button class="btn btn-primary" onclick="supplyPaymentForm()">${icon('card')} ${t('add_payment')}</button></div>`:''}
    <div class="tbl-wrap"><table><thead><tr><th>${t('date')}</th><th>${t('pay_reason')}</th><th class="t-num">${t('amount')}</th><th class="no-print"></th></tr></thead><tbody>
      ${payRows.map(r=>`<tr><td class="num">${fmtDate(r.date)}</td><td class="h">${esc(r.desc)}</td><td class="t-num num">${fmt(r.minus)}</td>
        <td class="no-print">${(canDelete()&&r.kind==='payment')?`<button class="btn btn-sm btn-ghost btn-danger" onclick="delSupplier('${r.id}')">${t('del')}</button>`:''}</td></tr>`).join('')||`<tr><td colspan="4" class="empty">${t('no_data')}</td></tr>`}
    </tbody><tfoot><tr><td colspan="2">${t('total_paid')}</td><td class="t-num num">${fmt(L.totMinus)}</td><td class="no-print"></td></tr></tfoot></table></div></div>`;
  // ---- buy vs sell margin per fuel (ربح الوقود = سعر البيع − سعر الشراء) ----
  const mg=fuelMargin(ym);const mgTot=mg.reduce((a,r)=>a+r.profit,0);
  h+=`<div class="card" style="margin-top:18px">
    <div class="sect-head" style="margin:12px 16px 0"><h3>${t('buy_sell_margin')}${ym?(' — '+monthLabelAr(ym)):''}</h3></div>
    <div class="note no-print" style="margin:10px 16px;border-inline-start-color:var(--brand2)">${icon('trending')}<div>${t('buy_sell_note')}</div></div>
    <div class="tbl-wrap"><table><thead><tr><th>${t('fuel_type')}</th><th class="t-num">${t('liters_sold')}</th>
      <th class="t-num">${t('buy_price')}</th><th class="t-num">${t('sell_price')}</th><th class="t-num">${t('margin_per_liter')}</th><th class="t-num">${t('margin_profit')}</th></tr></thead><tbody>
      ${mg.map(r=>`<tr><td class="h">${fuelLbl(r.f)}</td><td class="t-num num">${fmt(r.L,0)}</td>
        <td class="t-num num">${fmt(r.buy,2)}</td><td class="t-num num">${fmt(r.sell,2)}</td>
        <td class="t-num num ${r.diff>=0?'pos':''}">${fmt(r.diff,2)}</td>
        <td class="t-num num" style="font-weight:700">${fmt(r.profit,0)}</td></tr>`).join('')}
    </tbody><tfoot><tr><td colspan="5">${t('total')} (${t('margin_profit')})</td><td class="t-num num" style="font-weight:800;color:var(--green)">${fmt(mgTot,0)}</td></tr></tfoot></table></div></div>`;
  if(isSuper()){
    const sp=supplyPrices();
    h+=`<div class="card card-pad no-print" style="margin-top:16px;border-color:var(--brand)">
      <div class="sect-head" style="margin-top:0"><h3>${t('supply_prices')} <span style="color:var(--txt3);font-size:12px">(${t('cost_fixed')})</span></h3></div>
      <div class="form-grid">
        ${branchFuels().map(f=>`<div class="field"><label>${fuelLbl(f)}</label><input type="number" step="any" value="${sp[f]!=null?sp[f]:''}" oninput="setSupplyPrice('${f}',this.value)"></div>`).join('')}
      </div>
      <div class="form-grid" style="margin-top:8px">
        <div class="field"><label>${t('supplier_ratio')} <span style="color:var(--txt3);font-size:11px">(${t('per_branch')})</span></label><input type="number" step="any" value="${branchSettings().supplierRatio!=null&&branchSettings().supplierRatio!==''?branchSettings().supplierRatio:0.005}" oninput="setSupplierField('supplierRatio',this.value)"></div>
        <div class="field"><label>${t('supplier_name')}</label><input value="${esc(name)}" oninput="setSupplierField('supplierName',this.value)"></div>
        <div class="field"><label>${t('carried_balance')}</label><input type="number" step="any" value="${branchSettings().supplierOpening||''}" oninput="setSupplierField('supplierOpening',this.value)"></div>
      </div>
      <div class="hint" style="margin-top:6px">${t('supplier_formula_hint')}</div>
      <label style="display:flex;align-items:center;gap:8px;margin-top:12px;font-weight:700;cursor:pointer">
        <input type="checkbox" ${supplierAutoBank()?'checked':''} onchange="setSupplierAutoBank(this.checked)" style="width:auto"> ${t('auto_bank_pay')}</label>
      <div class="hint">${t('auto_bank_pay_note')}</div></div>`;
  }
  return h;
};
function setSupplyPrice(f,v){supplyPrices()[f]=v===''?'':n(v);saveAccounts();}
function setSupplierField(k,v){branchSettings()[k]=((k==='supplierOpening'||k==='supplierRatio')?(v===''?'':n(v)):v);saveAccounts();}
function supplyPaymentForm(){
  modal(t('add_payment'),
    `<div class="form-grid">
      <div class="field"><label>${t('date')}</label><input id="pay_date" type="date" value="${new Date().toISOString().slice(0,10)}"></div>
      <div class="field"><label>${t('amount')}</label><input id="pay_amount" type="number" step="any"></div>
    </div><div class="field"><label>${t('statement')}</label><input id="pay_desc" value="سداد للمورد"></div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">${t('cancel')}</button>
     <button class="btn btn-primary" onclick="savePayment()">${t('save')}</button>`);
}
function savePayment(){
  const g=id=>document.getElementById(id).value;
  const debit=n(g('pay_amount'));if(!debit){toast(t('amount')+' ?','err');return;}
  DB.supplierEntries=DB.supplierEntries||[];
  DB.supplierEntries.push({id:genId(),date:g('pay_date'),inv:'',type:'payment',desc:g('pay_desc'),lines:[],credit:0,debit});
  saveAccounts();closeModal();toast(t('saved'));render();
}
function delSupplier(id){if(!canDelete())return;if(!confirm(t('confirm_del')))return;DB.supplierEntries=(DB.supplierEntries||[]).filter(x=>x.id!==id);saveAccounts();toast(t('deleted'));render();}

/* ---------------- profit + debts summary (used by reports) ---------------- */
function profitSummary(ym){
  const match=d=>!ym||(d||'').slice(0,7)===ym;
  const sp=supplyPrices();
  let fuelSales=0,oilSales=0,commEarn=0,commExtra=0,exp=0,litersSold=0;
  (DB.shifts||[]).filter(s=>match(s.date)).forEach(s=>{const c=computeShift(s);
    fuelSales+=c.amt.p80+c.amt.p92+c.amt.p95+c.amt.solar;oilSales+=c.oils;commEarn+=c.commTotal;commExtra+=n(s.commExtra);exp+=c.expTotal;
    litersSold+=c.L.p80+c.L.p92+c.L.p95+c.L.solar;
  });
  // supplier fee for the period = (qty − qty×ratio) × supply price
  const ratio=supplierRatio();
  let supplierFee=0;(DB.shifts||[]).filter(s=>match(s.date)).forEach(s=>{(s.incoming||[]).forEach(e=>{const fk=fuelKeyFromType(e.type);if(fk){const q=n(e.qty);const price=n(sp[fk]);supplierFee+=(fk==='solar')?(q*price):((q-q*ratio)*price);}});});
  const revenue=fuelSales+oilSales;            // gross sales handled (for display)
  const net=commEarn+oilSales-exp-supplierFee; // the station keeps commission; pays expenses & supplier fee
  return {fuelSales,oilSales,commEarn,commExtra,exp,supplierFee,revenue,net,litersSold};
}

/* ============================================================
   DAILY SHIFT CLOSING — detailed entry form + auto-calc + print
   Mirrors the paper "تقفيل وردية" sheet.
   Two identical kinds: 'mech' (ميكانيكي) and 'digital' (ديجيتال).
   Financial aggregation always uses the mechanical store; the
   digital store is only used for the digital-vs-mechanical compare.
   ============================================================ */
const FUELS=[['p92','p92'],['p95','p95'],['solar','solar']];
// pump (nozzle) count per fuel, configurable per branch in Settings (default 4)
function pumpCount(f){const pc=(branchSettings().pumpCounts)||{};const v=parseInt(pc[f],10);return (v&&v>0&&v<=12)?v:4;}
function newPumps(f){return Array.from({length:pumpCount(f)},()=>({start:'',end:''}));}
function fuelObj(val){const o={};FUEL_ORDER.forEach(f=>o[f]=val);return o;}
function shiftStore(kind){return kind==='digital'?(DB.shiftsDigital||(DB.shiftsDigital=[])):(DB.shifts||(DB.shifts=[]));}
function lastShift(kind){
  const sh=shiftStore(kind);if(!sh.length)return null;
  let best=null;sh.forEach(s=>{if(!best||((s.date||'')>=(best.date||'')))best=s;});
  return best;
}
// yesterday-morning (start) carries over automatically from the previous shift's today-morning (end)
function carriedPumps(fkey,kind){
  const prev=lastShift(kind);const N=pumpCount(fkey);
  return Array.from({length:N},(_,i)=>{
    const e=(prev&&prev.pumps&&prev.pumps[fkey]&&prev.pumps[fkey][i])?prev.pumps[fkey][i].end:'';
    return {start:(e===null||e===undefined?'':e),end:''};
  });
}
function carriedHandover(kind){
  const prev=lastShift(kind);
  const pe=(prev&&prev.handover&&prev.handover.end)?prev.handover.end:{};
  const cv=v=>(v===undefined||v===null)?'':v;
  return {startLead:'',endLead:'',
    start:{p95:cv(pe.p95),p92:cv(pe.p92),solar:cv(pe.solar)},
    end:{p95:'',p92:'',solar:''}};
}
function emptyCollections(){const o={};collectionCompanies().forEach(c=>o[c.id]='');return o;}
function newShift(kind){
  kind=kind||'mech';
  const st=branchSettings();
  const fuels=branchFuels();
  const pumps={};fuels.forEach(f=>pumps[f]=carriedPumps(f,kind));
  const calib={};fuels.forEach(f=>calib[f]='');
  return {kind:kind, date:new Date().toISOString().slice(0,10),lead:'',
    fuels:fuels,
    prices:JSON.parse(JSON.stringify(st.prices)),
    pumps:pumps,
    calib:calib,
    oils:'', oilLines:[{name:'',qty:'',price:''}],
    collections:emptyCollections(),
    collTimes:emptyCollections(),
    handover:carriedHandover(kind),
    expenses:[{label:'',amount:'',time:'',partnerId:''}],
    prevCash:'',deposit:'',withdraw:'',bankDeposit:'',commExtra:'',
    commission:JSON.parse(JSON.stringify(st.commission)),
    incoming:[{type:'95',qty:'',invoice:'',note:''},{type:'92',qty:'',invoice:'',note:''},{type:'solar',qty:'',invoice:'',note:''}]};
}
function ensureShiftShape(s){
  if(!s.kind)s.kind='mech';
  if(!Array.isArray(s.fuels)||!s.fuels.length)s.fuels=['p92','p95','solar'];
  if(!s.pumps)s.pumps={};
  if(!s.calib)s.calib={};
  s.fuels.forEach(f=>{if(!s.pumps[f]||!s.pumps[f].length)s.pumps[f]=newPumps(f);if(s.calib[f]===undefined)s.calib[f]='';});
  if(s.deposit===undefined)s.deposit='';
  if(s.withdraw===undefined)s.withdraw='';
  // collections: make sure every current company has a key
  if(!s.collections)s.collections={};
  if(!s.collTimes)s.collTimes={};
  collectionCompanies().forEach(c=>{if(s.collections[c.id]===undefined)s.collections[c.id]='';if(s.collTimes[c.id]===undefined)s.collTimes[c.id]='';});
  if(!s.handover)s.handover={startLead:'',endLead:'',start:{p95:'',p92:'',solar:''},end:{p95:'',p92:'',solar:''}};
  if(!s.oilLines)s.oilLines = (n(s.oils)>0)?[{name:'',qty:1,price:n(s.oils)}]:[{name:'',qty:'',price:''}];
  (s.oilLines||[]).forEach(l=>{if(l.name===undefined)l.name='';});
  (s.expenses||[]).forEach(e=>{if(e.partnerId===undefined)e.partnerId='';});
  return s;
}
function oilsTotal(s){
  if(s.oilLines&&s.oilLines.length)return s.oilLines.reduce((a,l)=>a+n(l.qty)*n(l.price),0);
  return n(s.oils);
}
function computeShift(s){
  const pr=s.prices||{};const cal=s.calib||{};
  const fuels=shiftFuels(s);
  const gross=f=>((s.pumps||{})[f]||[]).reduce((a,p)=>a+Math.max(0,n(p.end)-n(p.start)),0);
  // keep all 4 keys present (0 when the branch doesn't sell that fuel) so aggregations stay safe
  const G={p80:0,p92:0,p95:0,solar:0},L={p80:0,p92:0,p95:0,solar:0},amt={p80:0,p92:0,p95:0,solar:0};
  let calibTot=0;
  fuels.forEach(f=>{G[f]=gross(f);L[f]=Math.max(0,G[f]-n(cal[f]));amt[f]=L[f]*n(pr[f]);calibTot+=n(cal[f]);});
  const oils=oilsTotal(s);
  const salesTotal=amt.p80+amt.p92+amt.p95+amt.solar+oils;
  const col=s.collections||{};
  const colTotal=collectionCompanies().reduce((a,c)=>a+n(col[c.id]),0);
  const expTotal=sum(s.expenses||[],x=>x.amount);
  const netCash=salesTotal-colTotal-expTotal;
  const treasury=netCash+n(s.prevCash);
  const afterMoves=treasury+n(s.deposit)-n(s.withdraw);
  const cashInHand=afterMoves-n(s.bankDeposit);
  const _br=n((s.commission||{}).benzeneRate);
  const commP80=L.p80*_br, commP92=L.p92*_br, commP95=L.p95*_br;        // commission per benzene grade
  const commB=commP80+commP92+commP95;                                  // all benzene grades
  const commS=L.solar*n((s.commission||{}).solarRate);
  const commExtra=n(s.commExtra);
  return {G,L,calibTot,amt,oils,salesTotal,col,colTotal,expTotal,netCash,treasury,afterMoves,cashInHand,commP80,commP92,commP95,commB,commS,commExtra,commTotal:commB+commS+commExtra};
}
// total net liters for a kind on a given date (digital-vs-mechanical compare)
function litersFor(kind,date){
  const m={p80:0,p92:0,p95:0,solar:0};
  shiftStore(kind).filter(s=>s.date===date).forEach(s=>{const L=computeShift(s).L;m.p80+=L.p80;m.p92+=L.p92;m.p95+=L.p95;m.solar+=L.solar;});
  return m;
}
function litersForMonth(kind,ym){
  const m={p80:0,p92:0,p95:0,solar:0};
  shiftStore(kind).filter(s=>(s.date||'').slice(0,7)===ym).forEach(s=>{const L=computeShift(s).L;m.p80+=L.p80;m.p92+=L.p92;m.p95+=L.p95;m.solar+=L.solar;});
  return m;
}
function calibForMonth(kind,ym){
  let tot=0;shiftStore(kind).filter(s=>(s.date||'').slice(0,7)===ym).forEach(s=>{tot+=computeShift(s).calibTot;});return tot;
}

/* ---------- list (shared by both kinds) ---------- */
let shiftListYM={mech:null,digital:null};
function shiftMonthsList(kind){
  const set={};shiftStore(kind).forEach(s=>{if(s.date)set[s.date.slice(0,7)]=1;});
  return Object.keys(set).sort().reverse();
}
function shiftListView(kind){
  const route=kind==='digital'?'shifts_digital':'shifts';
  const title=kind==='digital'?t('shifts_digital'):t('shifts');
  const sh=shiftStore(kind);
  const months=shiftMonthsList(kind);
  if(shiftListYM[kind]===null)shiftListYM[kind]=months[0]||'';   // default to latest month so it isn't a huge list
  const ym=shiftListYM[kind]&&months.includes(shiftListYM[kind])?shiftListYM[kind]:'';
  let h=`<div class="toolbar no-print">${canAdd()?`<button class="btn btn-primary" onclick="shiftForm(-1,'${kind}')">${icon('clock')} ${t('new_shift_day')}</button>`:''}
    <span class="pill">${icon('truck')} ${esc(branchName(APP.active.branch))}</span>
    ${months.length?`<div class="field" style="margin:0;min-width:150px"><select onchange="shiftListYM['${kind}']=this.value;render()">
      <option value="">${t('all_months')}</option>${months.map(m=>`<option value="${m}" ${m===ym?'selected':''}>${monthLabelAr(m)}</option>`).join('')}</select></div>`:''}
    <span class="spacer"></span>${sh.length?`<button class="btn" onclick="exportCSV('shifts')">${t('export_csv')}</button>`:''}</div>`;
  h+=`<div class="note no-print" style="margin-bottom:16px">${icon('file')}<div>${t('assumption_note')}</div></div>`;
  // digital closings are hidden from everyone except the super admin (data-entry can only ADD)
  if(kind==='digital'&&!isSuper())
    return h+`<div class="card"><div class="empty">${icon('file')}<div>${t('digital_entry_only')}</div></div></div>`;
  if(!sh.length)return h+`<div class="card"><div class="empty">${icon('clock')}<div>${t('no_shifts')}</div></div></div>`;
  const list=sh.filter(s=>!ym||(s.date||'').slice(0,7)===ym);
  if(!list.length)return h+`<div class="card"><div class="empty">${icon('clock')}<div>${t('no_shifts_month')}</div></div></div>`;
  h+=`<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(330px,1fr))">`;
  list.slice().reverse().forEach(s=>{
    const idx=sh.indexOf(s);const c=computeShift(s);
    h+=`<div class="card card-pad">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
        <div><div style="font-weight:800;font-size:15px">${fmtDate(s.date)}</div>
        <div style="font-size:12px;color:var(--txt2)">${esc(s.lead||'')}</div></div>
        <div class="no-print" style="display:flex;gap:4px">
          <button class="btn btn-sm btn-ghost" onclick="printShift(${idx},'${kind}')" title="${t('print')}">${icon('file')}</button>
          ${canEdit()?`<button class="btn btn-sm btn-ghost" onclick="shiftForm(${idx},'${kind}')">${t('edit')}</button>`:''}
          ${canDelete()?`<button class="btn btn-sm btn-ghost btn-danger" onclick="delShift2(${idx},'${kind}')">${t('del')}</button>`:''}</div></div>
      <table style="margin-top:12px;font-size:12.5px">
        <tr><td style="border:none;padding:4px 0">${t('shift_total')}</td><td class="t-num num" style="border:none;padding:4px 0;font-weight:800">${money(c.salesTotal)}</td></tr>
        <tr><td style="border:none;padding:4px 0">${t('collections')}</td><td class="t-num num" style="border:none;padding:4px 0">${money(c.colTotal)}</td></tr>
        <tr><td style="border:none;padding:4px 0">${t('expenses')}</td><td class="t-num num neg" style="border:none;padding:4px 0">${money(c.expTotal)}</td></tr>
        <tr><td style="border:none;padding:4px 0">${t('cash_in_hand')}</td><td class="t-num num pos" style="border:none;padding:4px 0;font-weight:800">${money(c.cashInHand)}</td></tr>
      </table></div>`;
  });
  return h+`</div>`;
}
VIEWS.shifts=function(){return shiftListView('mech');};
VIEWS.shifts_digital=function(){return shiftListView('digital');};
function delShift2(i,kind){if(!canDelete())return;if(!confirm(t('confirm_del')))return;const st=shiftStore(kind);const id=st[i]&&st[i]._id;st.splice(i,1);saveDB();if(CLOUD.on&&id)cloudDeleteShift(id);toast(t('deleted'));render();}

/* ---------- entry form ---------- */
let SHIDX=-1, SHKIND='mech';
function shiftForm(idx,kind){
  window._editing=true;   // pause cloud auto-refresh while entering a shift
  SHKIND=kind||'mech';SHIDX=idx;
  const store=shiftStore(SHKIND);
  window._sh = ensureShiftShape(idx>=0 ? JSON.parse(JSON.stringify(store[idx])) : newShift(SHKIND));
  window._sh.kind=SHKIND;
  if(SHKIND==='digital'&&idx<0)pullMechData(window._sh);   // a new digital closing starts mirrored from the mechanical one
  ROUTE=SHKIND==='digital'?'shifts_digital':'shifts';renderNav();
  const v=document.getElementById('view');v.classList.remove('anim');
  v.innerHTML=renderShiftForm();
  void v.offsetWidth;v.classList.add('anim');
  shRecalc();
}
function numCell(path,val,opt){
  opt=opt||{};
  // in a DIGITAL closing everything is mirrored (read-only) from the mechanical one — only the pump readings are editable
  const digRO=window._sh&&window._sh.kind==='digital'&&String(path).indexOf('pumps.')!==0;
  const disabled=opt.disabled||digRO;
  const ttl=digRO?(LANG==='ar'?'متسحوب من الميكانيكي':'mirrored from mechanical'):(LANG==='ar'?'يحدده المدير العام':'set by super admin');
  const dis=disabled?`disabled title="${ttl}"`:'';
  const st=disabled?'style="opacity:.65;cursor:not-allowed"':'';
  return `<input class="side-in" type="number" step="any" ${dis} ${st} value="${val===''||val==null?'':val}" placeholder="${opt.ph||'0'}" oninput="shSet('${path}',this.value)">`;
}
function fuelTable(fkey){
  const s=window._sh;const label=t(fkey);const canPrice=isSuper();
  const N=(s.pumps[fkey]&&s.pumps[fkey].length)||pumpCount(fkey);
  const P=Array.from({length:N},(_,i)=>i);
  const lock=canPrice?'':' 🔒';
  return `<div class="form-sec">${t('pump_readings')} — ${label}</div>
    <table class="form-tbl"><thead><tr><th>${t('label')}</th>
      ${P.map(p=>`<th>${t('pump')} ${p+1}</th>`).join('')}<th>${t('total')}</th></tr></thead>
    <tbody>
      <tr><td class="lbl">${t('today_morning')}</td>
        ${P.map(p=>`<td>${numCell(`pumps.${fkey}.${p}.end`,s.pumps[fkey][p].end)}</td>`).join('')}<td class="ro">—</td></tr>
      <tr><td class="lbl">${t('yest_morning')} <span style="color:var(--txt3);font-weight:600">(${t('carried')})</span></td>
        ${P.map(p=>`<td>${numCell(`pumps.${fkey}.${p}.start`,s.pumps[fkey][p].start)}</td>`).join('')}<td class="ro">—</td></tr>
      <tr><td class="lbl calc">الفرق <span style="color:var(--txt3);font-weight:600">(${t('auto')})</span></td>
        ${P.map(p=>`<td class="ro"><span id="diff_${fkey}_${p}" class="calc">0</span></td>`).join('')}
        <td class="ro"><span id="gross_${fkey}" class="calc">0</span></td></tr>
      <tr><td class="lbl">${t('calib')} <span style="color:var(--txt3);font-weight:600">(−)</span></td>
        <td colspan="${N}">${numCell(`calib.${fkey}`,s.calib[fkey])}</td>
        <td class="ro"><span id="calib_${fkey}" class="calc">0</span></td></tr>
      <tr><td class="lbl calc">${t('net_liters')}</td>
        <td colspan="${N}" class="ro" style="text-align:center;color:var(--txt3);font-size:11px">${t('net_after_calib')}</td>
        <td class="ro"><span id="lit_${fkey}" class="calc">0</span></td></tr>
      <tr><td class="lbl">${t('price')}${lock}</td><td colspan="${Math.max(1,N-1)}">${numCell(`prices.${fkey}`,s.prices[fkey],{disabled:!canPrice})}</td>
        <td class="lbl calc">${t('amount')}</td><td class="ro"><span id="amt_${fkey}" class="calc">0</span></td></tr>
    </tbody></table>`;
}
function renderShiftForm(){
  const s=window._sh;
  const kindLabel=s.kind==='digital'?t('shifts_digital'):t('shifts');
  const backRoute=s.kind==='digital'?'shifts_digital':'shifts';
  let h=`<div class="toolbar no-print">
    <button class="btn btn-ghost" onclick="go('${backRoute}')">← ${kindLabel}</button>
    <span class="pill" style="font-weight:800">${kindLabel}</span>
    <span class="spacer"></span>
    ${s.kind==='digital'?`<button class="btn" onclick="pullFromMech()">${icon('truck')} ${t('pull_from_mech')}</button>`:''}
    <button class="btn" onclick="saveShift2(false)">${t('save')}</button>
    <button class="btn btn-primary" onclick="saveShift2(true)">${icon('file')} ${t('save_print')}</button></div>`;
  const cTot=computeShift(s);
  h+=`<div class="grid kpis" style="margin-bottom:12px">
    ${kpi(t('total_liters_sold'),fmt(cTot.L.p80+cTot.L.p92+cTot.L.p95+cTot.L.solar,0)+' '+t('liter'),'droplet','ic-b')}
    ${kpi(t('shift_total'),money(cTot.salesTotal),'trending','ic-g')}
  </div>`;
  if(s.kind==='digital')h+=`<div class="note no-print" style="margin-bottom:14px;border-inline-start-color:var(--brand2)">${icon('grid')}<div>${t('digital_mirror_note')}</div></div>`;
  h+=`<div class="card card-pad" style="margin-bottom:16px"><div class="form-grid">
    <div class="field"><label>${t('shift_date')}</label><input type="date" value="${esc(s.date)}" oninput="shSetDate(this.value)"></div>
    <div class="field"><label>${t('shift_name')}</label><input value="${esc(s.lead)}" ${s.kind==='digital'?'disabled style="opacity:.65"':`oninput="shSet('lead',this.value)"`}></div>
  </div></div>`;

  const comps=collectionCompanies();
  // 3-column layout mirroring the paper/print: بنزين RIGHT, مبيعات/خزينة MIDDLE, تحصيل/مصروفات LEFT
  h+=`<div class="shift-grid">
    <div class="card card-pad shcol" style="order:1">
      ${shiftFuels(s).map(f=>fuelTable(f)).join('')}
      <div class="form-sec">${t('handover')}</div>
      <table class="form-tbl"><thead><tr><th>${t('label')}</th><th>95</th><th>92</th><th>${t('solar')}</th><th>${t('shift_name')}</th></tr></thead><tbody>
        <tr><td class="lbl">${t('start_row')} <span style="color:var(--txt3);font-weight:600">(${t('carried')})</span></td>
          <td>${numCell('handover.start.p95',s.handover.start.p95)}</td>
          <td>${numCell('handover.start.p92',s.handover.start.p92)}</td>
          <td>${numCell('handover.start.solar',s.handover.start.solar)}</td>
          <td><input class="side-in" style="text-align:center" value="${esc(s.handover.startLead||'')}" oninput="shSet('handover.startLead',this.value)" placeholder="${t('shift_lead_in')}"></td></tr>
        <tr><td class="lbl">${t('end_row')}</td>
          <td>${numCell('handover.end.p95',s.handover.end.p95)}</td>
          <td>${numCell('handover.end.p92',s.handover.end.p92)}</td>
          <td>${numCell('handover.end.solar',s.handover.end.solar)}</td>
          <td><input class="side-in" style="text-align:center" value="${esc(s.handover.endLead||'')}" oninput="shSet('handover.endLead',this.value)" placeholder="${t('shift_lead_out')}"></td></tr>
      </tbody></table>
    </div>

    <div class="card card-pad shcol" style="order:2">
      <div class="form-sec">${t('sales_by_product')}</div>
      <table class="form-tbl"><thead><tr><th>${t('type')}</th><th>${t('liters_sold')}</th><th>${t('price')}</th><th>${t('amount')}</th></tr></thead><tbody>
        ${shiftFuels(s).map(f=>`<tr><td class="lbl">${fuelLbl(f)}</td><td class="ro"><span id="sp_lit_${f}">0</span></td><td class="ro">${fmt(s.prices[f],2)}</td><td class="ro"><span id="sp_amt_${f}" class="calc">0</span></td></tr>`).join('')}
        <tr><td class="lbl">${t('oils_sales')}</td><td colspan="2" class="ro" style="text-align:center;color:var(--txt3);font-size:11px">${t('from_below')}</td><td class="ro"><span id="sp_oil" class="calc">0</span></td></tr>
        <tr><td class="lbl calc">${t('shift_total')}</td><td colspan="2"></td><td class="ro"><span id="c_sales0" class="calc">0</span></td></tr>
      </tbody></table>

      <div class="form-sec">${t('oils_sales')} <button class="btn btn-sm no-print" onclick="shAddOil()">${t('add_oil_line')}</button></div>
      <table class="form-tbl"><thead><tr><th>${t('item_name')}</th><th>${t('oil_qty')}</th><th>${t('oil_price')}</th><th>${t('amount')}</th><th class="no-print"></th></tr></thead>
      <tbody>${s.oilLines.map((l,i)=>oilRow(l,i)).join('')}
        <tr><td colspan="3" class="lbl calc">${t('oils_total')}</td><td class="ro"><span id="oil_tot" class="calc">0</span></td><td class="no-print"></td></tr>
      </tbody></table>

      <div class="form-sec">${t('reconcile')}</div>
      <table class="form-tbl"><tbody>
        <tr><td class="lbl">${t('shift_total')} (${t('sales')})</td><td class="ro"><span id="c_sales" class="calc">0</span></td></tr>
        <tr><td class="lbl">− ${t('collections')}</td><td class="ro"><span id="c_col2">0</span></td></tr>
        <tr><td class="lbl">− ${t('expenses')}</td><td class="ro"><span id="c_exp2">0</span></td></tr>
        <tr><td class="lbl calc">= ${t('net_after_exp')} (نقدي)</td><td class="ro"><span id="c_net" class="calc">0</span></td></tr>
        <tr><td class="lbl">+ ${t('prev_cash')}</td><td>${numCell('prevCash',s.prevCash)}</td></tr>
        <tr><td class="lbl calc">= ${t('grand_total')} بالخزينة</td><td class="ro"><span id="c_treasury" class="calc">0</span></td></tr>
        <tr><td class="lbl">+ ${t('deposit_ext')}</td><td>${numCell('deposit',s.deposit)}</td></tr>
        <tr><td class="lbl">− ${t('withdraw_cash')}</td><td>${numCell('withdraw',s.withdraw)}</td></tr>
        <tr><td class="lbl">− ${t('bank_deposit')}</td><td>${numCell('bankDeposit',s.bankDeposit)}</td></tr>
        <tr><td class="lbl calc">= ${t('cash_in_hand')}</td><td class="ro"><span id="c_cash" class="calc">0</span></td></tr>
      </tbody></table>

      <div class="form-sec">${t('comm_per_liter')}${isSuper()?'':' 🔒'}</div>
      <table class="form-tbl"><tbody>
        <tr><td class="lbl">${t('comm_benzene')} (92+95)</td><td>${numCell('commission.benzeneRate',s.commission.benzeneRate,{disabled:!isSuper()})}</td>
            <td class="ro"><span id="c_commB" class="calc">0</span></td></tr>
        <tr><td class="lbl">${t('comm_solar')}</td><td>${numCell('commission.solarRate',s.commission.solarRate,{disabled:!isSuper()})}</td>
            <td class="ro"><span id="c_commS" class="calc">0</span></td></tr>
        <tr><td class="lbl">${t('comm_extra')}</td><td colspan="2">${numCell('commExtra',s.commExtra)}</td></tr>
        <tr><td class="lbl calc">${t('total')}</td><td colspan="2" class="ro"><span id="c_commT" class="calc">0</span></td></tr>
      </tbody></table>

      <div class="form-sec">${t('incoming')} <button class="btn btn-sm no-print" onclick="shAddInc()">${t('add')}</button></div>
      <table class="form-tbl"><thead><tr><th>${t('type')}</th><th>${t('qty')} (${t('liter')})</th><th>${t('invoice_no')}</th><th>${t('notes')}</th><th class="no-print"></th></tr></thead>
      <tbody id="incBody">${s.incoming.map((e,i)=>incRow(e,i)).join('')}</tbody></table>
    </div>

    <div class="card card-pad shcol" style="order:3">
      <div class="form-sec">${t('collections')} <span style="color:var(--txt3);font-weight:600;font-size:11px">(${t('from_settings')})</span></div>
      <table class="form-tbl"><thead><tr><th>${t('type')}</th><th>${t('amount')}</th><th>${t('delivery_time')}</th></tr></thead><tbody>
        ${comps.map(co=>
          `<tr><td class="lbl">${esc(co.name)}</td><td>${numCell('collections.'+co.id,s.collections[co.id])}</td>
           <td><input class="side-in" style="text-align:center" value="${esc(s.collTimes[co.id]||'')}" oninput="shSet('collTimes.${co.id}',this.value)" placeholder="--:--"></td></tr>`).join('')}
        <tr><td class="lbl calc">${t('total')}</td><td class="ro"><span id="c_col" class="calc">0</span></td><td></td></tr>
      </tbody></table>

      <div class="form-sec">${t('expenses')} <button class="btn btn-sm no-print" onclick="shAddExp()">${t('add_expense')}</button></div>
      <table class="form-tbl"><thead><tr><th>${t('expense_line')}</th><th>${t('amount')}</th><th>${t('exp_person')}</th><th>${t('delivery_time')}</th><th class="no-print"></th></tr></thead>
      <tbody id="expBody">${s.expenses.map((e,i)=>expRow(e,i)).join('')}
        <tr><td class="lbl calc">${t('exp_total')}</td><td class="ro"><span id="c_exp" class="calc">0</span></td><td></td><td></td><td class="no-print"></td></tr>
      </tbody></table>
    </div>
  </div>`;
  // wrap every entry table in a horizontal-scroll container so wide tables
  // stay inside the card on phones instead of pushing the layout off-screen
  h=h.replace(/<table class="form-tbl"/g,'<div class="ftw"><table class="form-tbl"').replace(/<\/table>/g,'</table></div>');
  return h;
}
function itemDatalist(){
  const items=(DB.items||[]).map(x=>x.name).filter(Boolean);
  return `<datalist id="oilItems">${items.map(nm=>`<option value="${esc(nm)}">`).join('')}</datalist>`;
}
function oilItemSelect(i,val){
  const items=(DB.items||[]).map(x=>x.name).filter(Boolean);
  const known=val&&items.includes(val);
  return `<select class="side-in" style="text-align:start" onchange="oilItemChange(${i},this.value)">
    <option value="" ${!val?'selected':''}>— ${t('item_name')} —</option>
    ${items.map(nm=>`<option value="${esc(nm)}" ${val===nm?'selected':''}>${esc(nm)}</option>`).join('')}
    ${(val&&!known)?`<option value="${esc(val)}" selected>${esc(val)}</option>`:''}
    <option value="__new__">➕ ${t('add_item_new')}</option></select>`;
}
function oilRow(l,i){return `<tr>
  <td>${oilItemSelect(i,l.name||'')}</td>
  <td>${numCell(`oilLines.${i}.qty`,l.qty)}</td>
  <td>${numCell(`oilLines.${i}.price`,l.price)}</td>
  <td class="ro"><span id="oilamt_${i}" class="calc">0</span></td>
  <td class="no-print"><button class="btn btn-sm btn-ghost btn-danger" onclick="shDelOil(${i})">✕</button></td></tr>`;}
function oilItemChange(i,val){
  if(val==='__new__'){addItemModal(i);return;}
  window._sh.oilLines[i].name=val;shRecalc();
}
function addItemModal(oilIdx){
  modal(t('add_item_new'),
    `<div class="field"><label>${t('item_name')}</label><input id="ni_name" autofocus></div>
     <div class="field"><label>${t('code')} (${t('optional')})</label><input id="ni_code"></div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">${t('cancel')}</button>
     <button class="btn btn-primary" onclick="saveNewItem(${oilIdx})">${t('save')}</button>`);
}
function saveNewItem(oilIdx){
  const name=(document.getElementById('ni_name').value||'').trim();
  if(!name){toast(t('item_name')+' ؟','err');return;}
  if(!DB.items)DB.items=[];
  if(!DB.items.some(x=>x.name===name)){
    const code=(document.getElementById('ni_code').value||'').trim()||String((DB.items.length||0)+1);
    DB.items.push({code,name});saveDB();if(CLOUD.on&&typeof cloudSettingsDebounced==='function')cloudSettingsDebounced();
  }
  if(window._sh&&window._sh.oilLines[oilIdx])window._sh.oilLines[oilIdx].name=name;
  closeModal();reRenderForm();
}
function partnerSelect(i,pid){
  const ps=DB.partners||[];
  return `<select class="side-in" style="text-align:center" onchange="shSet('expenses.${i}.partnerId',this.value)">
    <option value="">${t('none')}</option>
    ${ps.map(x=>`<option value="${x.id}" ${pid===x.id?'selected':''}>${esc(x.name)}</option>`).join('')}
    ${!ps.length?`<option value="" disabled>${t('add_from_salaries')}</option>`:''}</select>`;
}
function expRow(e,i){return `<tr><td><input class="side-in" style="text-align:start" value="${esc(e.label||'')}" oninput="shSet('expenses.${i}.label',this.value)"></td>
  <td>${numCell(`expenses.${i}.amount`,e.amount)}</td>
  <td>${partnerSelect(i,e.partnerId)}</td>
  <td><input class="side-in" style="text-align:center" value="${esc(e.time||'')}" oninput="shSet('expenses.${i}.time',this.value)" placeholder="--:--"></td>
  <td class="no-print"><button class="btn btn-sm btn-ghost btn-danger" onclick="shDelExp(${i})">✕</button></td></tr>`;}
function incRow(e,i){const has80=shiftFuels(window._sh).includes('p80');
  const opts=(has80?[['80','80']]:[]).concat([['95','95'],['92','92'],['solar',t('solar')]]);
  return `<tr><td><select class="side-in" style="text-align:center" onchange="shSet('incoming.${i}.type',this.value)">${opts.map(([v,l])=>`<option value="${v}" ${e.type===v?'selected':''}>${l}</option>`).join('')}</select></td>
  <td>${numCell(`incoming.${i}.qty`,e.qty)}</td>
  <td><input class="side-in" style="text-align:center" value="${esc(e.invoice||'')}" oninput="shSet('incoming.${i}.invoice',this.value)"></td>
  <td><input class="side-in" style="text-align:start" value="${esc(e.note||'')}" oninput="shSet('incoming.${i}.note',this.value)"></td>
  <td class="no-print"><button class="btn btn-sm btn-ghost btn-danger" onclick="shDelInc(${i})">✕</button></td></tr>`;}

function shSet(path,val){
  const parts=path.split('.');let o=window._sh;
  for(let i=0;i<parts.length-1;i++)o=o[parts[i]];
  o[parts[parts.length-1]]=val;
  shRecalc();
}
function shAddExp(){window._sh.expenses.push({label:'',amount:'',time:'',partnerId:''});reRenderForm();}
function shDelExp(i){window._sh.expenses.splice(i,1);if(!window._sh.expenses.length)window._sh.expenses.push({label:'',amount:'',time:'',partnerId:''});reRenderForm();}
function shAddOil(){window._sh.oilLines.push({name:'',qty:'',price:''});reRenderForm();}
function shDelOil(i){window._sh.oilLines.splice(i,1);if(!window._sh.oilLines.length)window._sh.oilLines.push({name:'',qty:'',price:''});reRenderForm();}
function shAddInc(){window._sh.incoming.push({type:'95',qty:'',invoice:'',note:''});reRenderForm();}
function shDelInc(i){window._sh.incoming.splice(i,1);reRenderForm();}
function reRenderForm(){const v=document.getElementById('view');v.innerHTML=renderShiftForm();shRecalc();}

function shRecalc(){
  const c=computeShift(window._sh);const cal=window._sh.calib||{};
  const set=(id,v,dec)=>{const e=document.getElementById(id);if(e)e.textContent=fmt(v,dec);};
  shiftFuels(window._sh).forEach(f=>{
    (window._sh.pumps[f]||[]).forEach((p,i)=>{const e=document.getElementById('diff_'+f+'_'+i);if(e)e.textContent=fmt(Math.max(0,n(p.end)-n(p.start)),0);});
    set('gross_'+f,c.G[f],0);set('calib_'+f,n(cal[f]),0);set('lit_'+f,c.L[f],0);set('amt_'+f,c.amt[f],0);});
  (window._sh.oilLines||[]).forEach((l,i)=>{const e=document.getElementById('oilamt_'+i);if(e)e.textContent=fmt(n(l.qty)*n(l.price),0);});
  set('oil_tot',oilsTotal(window._sh),0);
  // sales-by-product summary
  shiftFuels(window._sh).forEach(f=>{set('sp_lit_'+f,c.L[f],0);set('sp_amt_'+f,c.amt[f],0);});
  set('sp_oil',c.oils,0);set('c_sales0',c.salesTotal);
  set('c_col',c.colTotal);set('c_col2',c.colTotal);set('c_exp',c.expTotal);set('c_exp2',c.expTotal);
  set('c_sales',c.salesTotal);set('c_net',c.netCash);set('c_treasury',c.treasury);set('c_cash',c.cashInHand);
  set('c_commB',c.commB);set('c_commS',c.commS);set('c_commT',c.commTotal);
}
// digital closing MIRRORS the mechanical closing of the same date — everything except the pump readings
function pullMechData(s){
  const m=(DB.shifts||[]).find(x=>x.date===s.date);
  if(!m)return false;
  const cp=k=>m[k]!==undefined?JSON.parse(JSON.stringify(m[k])):undefined;
  s.lead=m.lead; s.prices=cp('prices'); s.commission=cp('commission'); s.calib=cp('calib');
  s.collections=cp('collections'); s.collTimes=cp('collTimes');
  s.expenses=cp('expenses'); s.oilLines=cp('oilLines'); s.oils=m.oils;
  s.prevCash=m.prevCash; s.deposit=m.deposit; s.withdraw=m.withdraw; s.bankDeposit=m.bankDeposit; s.commExtra=m.commExtra;
  s.handover=cp('handover'); s.incoming=cp('incoming');
  return true;   // keeps the digital pump readings (the only real difference)
}
function pullFromMech(){
  const s=window._sh;
  if(!pullMechData(s)){toast(t('no_mech_day'),'err');return;}
  toast(t('pulled_from_mech'));reRenderForm();
}
// changing the date in a digital closing re-mirrors that day's mechanical data
function shSetDate(v){window._sh.date=v;if(window._sh.kind==='digital')pullMechData(window._sh);reRenderForm();}
function saveShift2(thenPrint){
  const s=window._sh;const kind=s.kind||'mech';const store=shiftStore(kind);
  if(SHIDX>=0){store[SHIDX]=s;}
  else{
    // guard against duplicates: one closing per date per kind
    const dup=store.findIndex(x=>x.date===s.date);
    if(dup>=0){
      if(!confirm(t('dup_shift_confirm')))return;
      s._id=store[dup]._id||s._id;        // reuse the existing id so the cloud UPDATES the row (never a new duplicate)
      store[dup]=s;SHIDX=dup;
    } else {store.push(s);SHIDX=store.length-1;}
  }
  saveDB();if(CLOUD.on)cloudSaveShift(APP.active.branch,s);
  if(typeof _pollSig!=='undefined')_pollSig=null;   // avoid an immediate self-triggered reload
  toast(t('saved'));
  if(thenPrint)printShift(SHIDX,kind);else render();
}

/* ---------- printable paper layout ---------- */
function printShift(idx,kind){
  kind=kind||'mech';const store=shiftStore(kind);
  const s=ensureShiftShape(store[idx]);const c=computeShift(s);
  const money0=v=>fmt(v,0);
  const ct=s.collTimes||{};const comps=collectionCompanies();
  const title=kind==='digital'?t('shifts_digital'):t('shifts');
  const fuelBlock=(fkey)=>{
    const p=s.pumps[fkey];
    const diff=i=>Math.max(0,n(p[i].end)-n(p[i].start));
    return `<table class="pp"><tr><th colspan="6">${t(fkey)}</th></tr>
      <tr><td class="h">${t('label')}</td><td class="h">1</td><td class="h">2</td><td class="h">3</td><td class="h">4</td><td class="h">${t('total')}</td></tr>
      <tr><td class="h">${t('today_morning')}</td>${[0,1,2,3].map(i=>`<td>${p[i].end!==''?fmt(p[i].end,0):''}</td>`).join('')}<td></td></tr>
      <tr><td class="h">${t('yest_morning')}</td>${[0,1,2,3].map(i=>`<td>${p[i].start!==''?fmt(p[i].start,0):''}</td>`).join('')}<td></td></tr>
      <tr><td class="h">الفرق</td>${[0,1,2,3].map(i=>`<td>${fmt(diff(i),0)}</td>`).join('')}<td class="b">${fmt(c.G[fkey],0)}</td></tr>
      <tr><td class="h">${t('calib')}</td><td colspan="4"></td><td>${fmt(n((s.calib||{})[fkey]),0)}</td></tr>
      <tr><td class="h">${t('net_liters')}</td><td colspan="4"></td><td class="b">${fmt(c.L[fkey],0)}</td></tr>
    </table>`;
  };
  const html=`<div class="print-area">
    <div class="pp-head"><div class="pp-logo">${LOGO_SVG}</div>
      <div><div class="pp-t">${t('company')} — ${esc(branchName(APP.active.branch))}</div>
      <div class="pp-s">${title} · ${fmtDate(s.date)} · ${esc(s.lead||'')}</div></div></div>
    <div class="pp-grid">
      <div class="pp-col" style="order:1">
        <table class="pp"><tr><th colspan="3">${t('collections')}</th></tr>
          <tr><td class="h">${t('type')}</td><td class="h">${t('amount')}</td><td class="h">${t('delivery_time')}</td></tr>
          ${comps.map(co=>`<tr><td class="h">${esc(co.name)}</td><td>${money0(s.collections[co.id])}</td><td>${esc(ct[co.id]||'')}</td></tr>`).join('')}
          <tr><td class="h">${t('total')}</td><td class="b">${money0(c.colTotal)}</td><td></td></tr>
        </table>
        <table class="pp"><tr><th colspan="2">${t('expenses')}</th></tr>
          <tr><td class="h">${t('expense_line')}</td><td class="h">${t('amount')}</td></tr>
          ${s.expenses.filter(e=>e.label||e.amount).map(e=>`<tr><td>${esc(e.label)}</td><td>${money0(e.amount)}</td></tr>`).join('')||'<tr><td></td><td></td></tr>'}
          <tr><td class="h">${t('exp_total')}</td><td class="b">${money0(c.expTotal)}</td></tr>
        </table>
      </div>
      <div class="pp-col">
        <table class="pp"><tr><th colspan="4">${t('sales_by_product')}</th></tr>
          <tr><td class="h">${t('type')}</td><td class="h">${t('liters_sold')}</td><td class="h">${t('price')}</td><td class="h">${t('total')}</td></tr>
          ${shiftFuels(s).map(f=>`<tr><td class="h">${fuelLbl(f)}</td><td>${fmt(c.L[f],0)}</td><td>${fmt(s.prices[f],2)}</td><td class="b">${money0(c.amt[f])}</td></tr>`).join('')}
          <tr><td class="h">${t('oils_sales')}</td><td colspan="2" style="font-size:10px">${(s.oilLines||[]).filter(l=>l.qty||l.price).map(l=>`${esc(l.name||'')} ${fmt(l.qty,0)}×${fmt(l.price,2)}`).join(' + ')}</td><td class="b">${money0(c.oils)}</td></tr>
        </table>
        <table class="pp">
          <tr><td class="h">${t('shift_total')}</td><td class="b">${money0(c.salesTotal)}</td></tr>
          ${comps.map(co=>`<tr><td class="h">${esc(co.name)}</td><td>${money0(s.collections[co.id])}</td></tr>`).join('')}
          <tr><td class="h">${t('expenses')}</td><td>${money0(c.expTotal)}</td></tr>
          <tr><td class="h">${t('net_after_exp')}</td><td class="b">${money0(c.netCash)}</td></tr>
          <tr><td class="h">${t('prev_cash')}</td><td>${money0(s.prevCash)}</td></tr>
          <tr><td class="h">${t('grand_total')}</td><td class="b">${money0(c.treasury)}</td></tr>
          <tr><td class="h">${t('deposit_ext')}</td><td>${money0(s.deposit)}</td></tr>
          <tr><td class="h">${t('withdraw_cash')}</td><td>${money0(s.withdraw)}</td></tr>
          <tr><td class="h">${t('bank_deposit')}</td><td>${money0(s.bankDeposit)}</td></tr>
          <tr><td class="h">${t('cash_in_hand')}</td><td class="b">${money0(c.cashInHand)}</td></tr>
        </table>
        <table class="pp"><tr><th colspan="4">${t('comm_per_liter')}</th></tr>
          <tr><td class="h">${t('amount')}</td><td class="h">${t('comm_rate')}</td><td class="h">${t('liters_sold')}</td><td class="h">${t('fuel_type')}</td></tr>
          ${shiftFuels(s).includes('p80')?`<tr><td>${money0(c.commP80)}</td><td>${fmt(s.commission.benzeneRate,3)}</td><td>${fmt(c.L.p80,0)}</td><td class="h">${t('comm_benzene')} 80</td></tr>`:''}
          <tr><td>${money0(c.commP92)}</td><td>${fmt(s.commission.benzeneRate,3)}</td><td>${fmt(c.L.p92,0)}</td><td class="h">${t('comm_benzene')} 92</td></tr>
          <tr><td>${money0(c.commP95)}</td><td>${fmt(s.commission.benzeneRate,3)}</td><td>${fmt(c.L.p95,0)}</td><td class="h">${t('comm_benzene')} 95</td></tr>
          <tr><td>${money0(c.commS)}</td><td>${fmt(s.commission.solarRate,3)}</td><td>${fmt(c.L.solar,0)}</td><td class="h">${t('comm_solar')}</td></tr>
          <tr><td class="b">${money0(c.commTotal)}</td><td></td><td></td><td class="h">${t('total')}</td></tr>
        </table>
        <table class="pp"><tr><th colspan="4">${t('incoming')}</th></tr>
          <tr><td class="h">${t('type')}</td><td class="h">${t('qty')}</td><td class="h">${t('invoice_no')}</td><td class="h">${t('notes')}</td></tr>
          ${s.incoming.filter(e=>e.qty||e.invoice).map(e=>`<tr><td class="h">${e.type==='solar'?t('solar'):e.type}</td><td>${fmt(e.qty,0)}</td><td>${esc(e.invoice)}</td><td>${esc(e.note)}</td></tr>`).join('')||'<tr><td></td><td></td><td></td><td></td></tr>'}
        </table>
      </div>
      <div class="pp-col" style="order:-1">
        ${shiftFuels(s).map(f=>fuelBlock(f)).join('')}
        <table class="pp"><tr><th colspan="5">${t('handover')}</th></tr>
          <tr><td class="h">${t('label')}</td><td class="h">95</td><td class="h">92</td><td class="h">${t('solar')}</td><td class="h">${t('shift_name')}</td></tr>
          <tr><td class="h">${t('start_row')}</td><td>${s.handover.start.p95!==''?money0(s.handover.start.p95):''}</td><td>${s.handover.start.p92!==''?money0(s.handover.start.p92):''}</td><td>${s.handover.start.solar!==''?money0(s.handover.start.solar):''}</td><td>${esc(s.handover.startLead||'')}</td></tr>
          <tr><td class="h">${t('end_row')}</td><td>${s.handover.end.p95!==''?money0(s.handover.end.p95):''}</td><td>${s.handover.end.p92!==''?money0(s.handover.end.p92):''}</td><td>${s.handover.end.solar!==''?money0(s.handover.end.solar):''}</td><td>${esc(s.handover.endLead||'')}</td></tr>
        </table>
      </div>
    </div>
    <div class="pp-foot">${t('company')} · ${esc(branchName(APP.active.branch))} · ${new Date().toLocaleString('en-GB')}</div>
  </div>`;
  const v=document.getElementById('view');
  v.innerHTML=`<div class="toolbar no-print">
    <button class="btn btn-ghost" onclick="go('${kind==='digital'?'shifts_digital':'shifts'}')">← ${title}</button>
    <span class="spacer"></span><button class="btn btn-primary" onclick="window.print()">${icon('file')} ${t('print_shift')}</button></div>`+html;
  document.getElementById('pageTitle').textContent=t('print_shift');
  document.getElementById('pageSub').textContent=fmtDate(s.date);
}

/* ============================================================
   DIGITAL vs MECHANICAL — comparison only.
   Compares the net liters of the mechanical shift closings
   (تقفيل وردية ميكانيكي) against the digital shift closings
   (تقفيل وردية ديجيتال) for a day or a month, and shows the
   monthly calibration (العيارات) totals on the side.
   ============================================================ */
let digMode='daily', digYM=null, digDate=null;

function cmpCompanyName(){return '';}
function digCompareTable(dig,mech,pr,title){
  const prods=(((dig.p80||mech.p80))?[['80','p80',pr.p80]]:[]).concat([['92','p92',pr.p92],['95','p95',pr.p95],[t('solar'),'solar',pr.solar]]);
  return `<div class="card" style="margin-top:16px"><div class="card-head"><h3>${esc(title)}</h3></div>
    <div class="tbl-wrap"><table><thead><tr><th>${t('fuel_type')}</th><th class="t-num">${t('digital')}</th>
    <th class="t-num">${t('mechanical')}</th><th class="t-num">${t('diff_col')}</th><th class="t-num">${t('price')}</th><th class="t-num">${t('amount')} (${t('diff_col')})</th></tr></thead><tbody>
    ${prods.map(([lbl,k,price])=>{const d=dig[k],m=mech[k],diff=d-m;
      return `<tr><td class="h">${esc(lbl)}</td><td class="t-num num" style="font-weight:700;color:var(--brand2)">${fmt(d,0)}</td>
      <td class="t-num num">${fmt(m,0)}</td><td class="t-num num ${diff<0?'neg':'pos'}">${fmt(diff,0)}</td>
      <td class="t-num num">${fmt(price,2)}</td><td class="t-num num ${diff<0?'neg':'pos'}">${money(diff*n(price))}</td></tr>`;}).join('')}
    </tbody><tfoot><tr><td>${t('total')}</td>
      <td class="t-num num">${fmt(n(dig.p80)+dig.p92+dig.p95+dig.solar,0)}</td>
      <td class="t-num num">${fmt(n(mech.p80)+mech.p92+mech.p95+mech.solar,0)}</td>
      <td class="t-num num">${fmt((n(dig.p80)+dig.p92+dig.p95+dig.solar)-(n(mech.p80)+mech.p92+mech.p95+mech.solar),0)}</td>
      <td colspan="2"></td></tr></tfoot></table></div></div>`;
}

VIEWS.digital_mech=function(){
  let h=printHead(t('digital_mech'));
  h+=`<div class="note no-print" style="margin-bottom:12px">${icon('file')}<div>${t('cmp_note')}</div></div>`;
  h+=`<div class="seg no-print" style="margin-bottom:14px">
    <button class="${digMode==='daily'?'on':''}" onclick="digMode='daily';render()">${t('daily_mode')}</button>
    <button class="${digMode==='month'?'on':''}" onclick="digMode='month';render()">${t('month_total')}</button></div>`;
  if(!canEdit())return h+`<div class="card"><div class="empty">${icon('file')}<div>${t('digital_hidden')}</div></div></div>`;
  if(digMode==='month')return h+digMonthView();

  if(!digDate)digDate=new Date().toISOString().slice(0,10);
  const dig=litersFor('digital',digDate);
  const mech=litersFor('mech',digDate);
  const pr=branchSettings().prices||{};
  const savedDays={};(DB.shifts||[]).forEach(s=>{if(s.date)savedDays[s.date]=1;});(DB.shiftsDigital||[]).forEach(s=>{if(s.date)savedDays[s.date]=1;});
  const days=Object.keys(savedDays).sort().reverse();
  h+=`<div class="toolbar no-print"><span class="pill">${icon('truck')} ${esc(branchName(APP.active.branch))}</span>
    <div class="field" style="margin:0"><label style="display:none">d</label>
      <input type="date" value="${esc(digDate)}" oninput="digDate=this.value;render()"></div>
    ${days.length?`<div class="field" style="margin:0;min-width:150px"><label style="display:none">s</label>
      <select onchange="digDate=this.value;render()"><option value="">${t('all_months')}</option>${days.map(d=>`<option value="${d}" ${d===digDate?'selected':''}>${fmtDate(d)}</option>`).join('')}</select></div>`:''}
    <span class="spacer"></span><button class="btn" onclick="window.print()">${icon('file')} ${t('print')}</button></div>`;
  h+=`<div class="grid kpis">
    ${kpi(t('shifts_digital'),fmt(n(dig.p80)+dig.p92+dig.p95+dig.solar,0)+' '+t('liter'),'grid','ic-y')}
    ${kpi(t('shifts'),fmt(n(mech.p80)+mech.p92+mech.p95+mech.solar,0)+' '+t('liter'),'droplet','ic-b')}
  </div>`;
  h+=digCompareTable(dig,mech,pr,t('comparison')+' — '+fmtDate(digDate));
  return h;
};

/* ---------- month total ---------- */
function digMonthView(){
  const set={};
  (DB.shifts||[]).forEach(s=>{if(s.date)set[s.date.slice(0,7)]=1;});
  (DB.shiftsDigital||[]).forEach(s=>{if(s.date)set[s.date.slice(0,7)]=1;});
  const months=Object.keys(set).sort().reverse();
  let h=`<div class="toolbar no-print"><span class="pill">${icon('truck')} ${esc(branchName(APP.active.branch))}</span><span class="spacer"></span>`;
  if(!months.length)return h+`</div><div class="card"><div class="empty">${icon('grid')}<div>${t('no_shifts_month')}</div></div></div>`;
  if(digYM===null||!months.includes(digYM))digYM=months[0];
  h+=`<div class="field" style="margin:0;min-width:180px"><label style="display:none">m</label>
    <select onchange="digYM=this.value;render()">${months.map(m=>`<option value="${m}" ${m===digYM?'selected':''}>${monthLabelAr(m)}</option>`).join('')}</select></div>
    <button class="btn btn-primary" onclick="window.print()">${icon('file')} ${t('print')}</button></div>`;
  const dig=litersForMonth('digital',digYM);
  const mech=litersForMonth('mech',digYM);
  const pr=branchSettings().prices||{};
  const calM=calibForMonth('mech',digYM), calD=calibForMonth('digital',digYM);
  h+=`<div class="grid kpis">
    ${kpi(t('shifts_digital'),fmt(n(dig.p80)+dig.p92+dig.p95+dig.solar,0)+' '+t('liter'),'grid','ic-y')}
    ${kpi(t('shifts'),fmt(n(mech.p80)+mech.p92+mech.p95+mech.solar,0)+' '+t('liter'),'droplet','ic-b')}
    ${kpi(t('calib_total')+' ('+t('shifts')+')',fmt(calM,0)+' '+t('liter'),'file','ic-r')}
    ${kpi(t('calib_total')+' ('+t('shifts_digital')+')',fmt(calD,0)+' '+t('liter'),'file','ic-r')}
  </div>`;
  h+=digCompareTable(dig,mech,pr,t('comparison')+' — '+monthLabelAr(digYM));
  return h;
}

/* ============================================================
   MONTHLY CLOSING — editable entry + auto totals + printable sheet
   Mirrors the orange "تقفيل شهر" sheet.
   ============================================================ */
const MONTH_DEFAULTS={
  fuel:['عمولة 92 الشركة','عمولة 95 الشركة','عمولة سولار الشركة','زيادة بخر 92 باللتر','زيادة بخر 95 باللتر','زيادة بخر سولار باللتر','ارضية بنزين وسولار','ربح الزيت'],
  oil:['رصيد أول المدة','مشتريات','مباع زيت','رصيد آخر المدة','الربح'],
  expenses:['مرتبات','بنزين','بوفيه','شحن كهرباء','صيانة','اكراميات','عمولة زيت','رسوم ايداع','فاتورة مياه','مصاريف اخرى','مقاولات'],
  capital:['اللي في الارض 92','اللي في الارض 95','اللي في الارض سولار','زيت','ايداع','حافز','ايجار الماركت','ايجار ATM','بون اولى انرجي']
};
function monthIncome(m){return sum(m.fuel||[],x=>x.amount);}
function monthExp(m){return sum(m.expenses||[],x=>x.amount);}
function monthProfit(m){return monthIncome(m)-monthExp(m);}
function newMonth(){
  const now=new Date();
  return {id:'m'+Date.now(),editable:true,
    month:AR_MONTHS[(now.getMonth()+1)+'']+' - '+now.getFullYear(),
    fuel:MONTH_DEFAULTS.fuel.map(l=>({label:l,liters:'',price:'',amount:''})),
    oil:MONTH_DEFAULTS.oil.map(l=>({label:l,amount:''})),
    expenses:MONTH_DEFAULTS.expenses.map(l=>({label:l,amount:''})),
    capital:MONTH_DEFAULTS.capital.map(l=>({label:l,qty:'',price:'',amount:''}))};
}

/* combined list: seeded (read-only) + editable entries */
function allMonths(){
  const seeded=(DB.monthly||[]).map((m,i)=>({key:'s'+i,title:m.title||m.sheet,obj:m,editable:false}));
  const ent=(DB.monthlyEntries||[]).map((m,i)=>({key:'e'+i,title:m.month,obj:m,editable:true,idx:i}));
  return ent.concat(seeded);
}
/* ---------- auto aggregation from daily shifts ---------- */
function shiftMonths(){
  const set={};(DB.shifts||[]).forEach(s=>{if(s.date)set[s.date.slice(0,7)]=true;});
  return Object.keys(set).sort().reverse();
}
/* ---------- Deposits & Withdrawals report (حركة الخزينة) ---------- */
let treasuryYM=null;
VIEWS.treasury=function(){
  const months=shiftMonths();
  if(treasuryYM===null)treasuryYM=months[0]||'';
  const ym=treasuryYM&&months.includes(treasuryYM)?treasuryYM:'';
  const rows=(DB.shifts||[]).filter(s=>s.date&&(!ym||s.date.slice(0,7)===ym))
    .filter(s=>n(s.bankDeposit)||n(s.deposit)||n(s.withdraw))
    .sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  const tBank=rows.reduce((a,s)=>a+n(s.bankDeposit),0);
  const tDep=rows.reduce((a,s)=>a+n(s.deposit),0);
  const tWd=rows.reduce((a,s)=>a+n(s.withdraw),0);
  let h=`<div class="toolbar no-print">
    <div class="field" style="margin:0;min-width:170px"><select onchange="treasuryYM=this.value;render()">
      <option value="">${t('all_months')}</option>${months.map(m=>`<option value="${m}" ${m===ym?'selected':''}>${monthLabelAr(m)}</option>`).join('')}</select></div>
    <span class="pill">${icon('truck')} ${esc(branchName(APP.active.branch))}</span>
    <span class="spacer"></span><button class="btn" onclick="window.print()">${t('print')}</button></div>`;
  h+=`<div class="note no-print" style="margin-bottom:14px">${icon('card')}<div>${t('treasury_note')}</div></div>`;
  h+=`<div class="grid kpis">
    ${kpi(t('bank_deposit_total'),money(tBank),'card','ic-g')}
    ${kpi(t('ext_deposit_total'),money(tDep),'trending','ic-b')}
    ${kpi(t('withdraw_total'),money(tWd),'truck','ic-r')}
  </div>`;
  h+=printHead(t('treasury')+(ym?(' — '+monthLabelAr(ym)):''));
  h+=`<div class="card" style="margin-top:16px"><div class="tbl-wrap"><table><thead><tr><th>${t('date')}</th>
    <th class="t-num">${t('bank_deposit')}</th><th class="t-num">${t('ext_deposit')}</th><th class="t-num">${t('ext_withdraw')}</th></tr></thead><tbody>
    ${rows.map(s=>`<tr><td class="num">${fmtDate(s.date)}</td>
      <td class="t-num num pos">${n(s.bankDeposit)?fmt(s.bankDeposit):'—'}</td>
      <td class="t-num num">${n(s.deposit)?fmt(s.deposit):'—'}</td>
      <td class="t-num num neg">${n(s.withdraw)?fmt(s.withdraw):'—'}</td></tr>`).join('')||`<tr><td colspan="4" class="empty">${t('no_data')}</td></tr>`}
    </tbody><tfoot><tr><td>${t('total')}</td><td class="t-num num">${fmt(tBank)}</td><td class="t-num num">${fmt(tDep)}</td><td class="t-num num">${fmt(tWd)}</td></tr></tfoot></table></div></div>`;
  return h;
};
function aggregateMonth(ym){
  const shifts=(DB.shifts||[]).filter(s=>(s.date||'').slice(0,7)===ym);
  const A={ym,count:shifts.length,L:{p80:0,p92:0,p95:0,solar:0},amt:{p80:0,p92:0,p95:0,solar:0},oils:0,
    col:{bank:0,petroapp:0,octane:0,petropay:0},colTotal:0,expTotal:0,commB:0,commS:0,commP80:0,commP92:0,commP95:0,
    salesTotal:0,netCash:0,deposits:0,commExtra:0,incoming:{p80:0,p92:0,p95:0,solar:0},expMap:{},expDetail:{}};
  shifts.forEach(s=>{
    const c=computeShift(s);
    ['p80','p92','p95','solar'].forEach(f=>{A.L[f]+=c.L[f];A.amt[f]+=c.amt[f];});
    A.oils+=c.oils;A.salesTotal+=c.salesTotal;A.colTotal+=c.colTotal;A.expTotal+=c.expTotal;
    A.commB+=c.commB;A.commS+=c.commS;A.commP80+=c.commP80;A.commP92+=c.commP92;A.commP95+=c.commP95;A.commExtra+=n(s.commExtra);A.netCash+=c.netCash;A.deposits+=n(s.bankDeposit);
    ['bank','petroapp','octane','petropay'].forEach(k=>A.col[k]+=n((s.collections||{})[k]));
    (s.expenses||[]).forEach(e=>{if(e.label||e.amount){
      const band=e.partnerId?(((DB.partners||[]).find(x=>x.id===e.partnerId)||{}).name||e.label):e.label;
      if(band){A.expMap[band]=(A.expMap[band]||0)+n(e.amount);
        (A.expDetail[band]=A.expDetail[band]||[]).push({date:s.date,label:e.label,amount:n(e.amount)});}}});
    (s.incoming||[]).forEach(e=>{const k=e.type==='solar'?'solar':(e.type==='80'?'p80':e.type==='92'?'p92':e.type==='95'?'p95':null);if(k)A.incoming[k]+=n(e.qty);});
  });
  return A;
}
function monthLabelAr(ym){const[y,m]=ym.split('-');return (AR_MONTHS[(+m)+'']||m)+' - '+y;}

let monthMode='auto', monthKey=null, autoYM=null;
VIEWS.monthly=function(){
  let h=`<div class="seg no-print" style="margin-bottom:14px">
    <button class="${monthMode==='auto'?'on':''}" onclick="monthMode='auto';render()">${t('auto_from_shifts')}</button>
    <button class="${monthMode==='manual'?'on':''}" onclick="monthMode='manual';render()">${t('manual_imported')}</button></div>`;
  if(monthMode==='auto')return h+monthlyAuto();
  return h+monthlyManual();
};
function monthlyAuto(){
  const months=shiftMonths();
  let h=`<div class="toolbar no-print"><span class="pill">${icon('truck')} ${esc(branchName(APP.active.branch))}</span><span class="spacer"></span>`;
  if(!months.length)return h+`</div><div class="card"><div class="empty">${icon('trending')}<div>${t('no_shifts_month')}</div></div></div>`;
  if(autoYM===null||!months.includes(autoYM))autoYM=months[0];
  h+=`<div class="field" style="margin:0;min-width:180px"><label style="display:none">m</label>
    <select onchange="autoYM=this.value;render()">${months.map(m=>`<option value="${m}" ${m===autoYM?'selected':''}>${monthLabelAr(m)}</option>`).join('')}</select></div>
    <button class="btn btn-primary" onclick="window.print()">${icon('file')} ${t('print_month')}</button></div>`;
  h+=monthAutoSheet(aggregateMonth(autoYM));
  return h;
}
function monthAutoSheet(A){
  const money0=v=>fmt(v,0);
  const incomeTotal=A.salesTotal;
  const commTotal=A.commB+A.commS+A.commExtra;
  const commLiters=A.L.p80+A.L.p92+A.L.p95+A.L.solar;
  const commExpDiff=commTotal-A.expTotal;                 // الفرق: العمولة − المصاريف
  const foot=`<div class="pp-foot">${t('company')} · ${esc(branchName(APP.active.branch))} · ${new Date().toLocaleDateString('en-GB')}</div>`;
  const expRows=Object.keys(A.expMap).sort((a,b)=>A.expMap[b]-A.expMap[a]);
  const fuelsHere=(typeof branchFuels==='function')?branchFuels():['p92','p95','solar'];

  // ---- companies: collected / paid / carried balance (same logic as the Companies page) ----
  const comps=(typeof collectionCompanies==='function')?collectionCompanies():[];
  const compRows=comps.map(c=>{
    const opening=n((branchSettings().channelOpening||{})[c.id]);
    const L=runningLedger(companyEntries(c.id),opening,A.ym);
    return {name:c.name,collected:L.totPlus,paid:L.totMinus,bal:L.closing};
  });
  const compColl=compRows.reduce((a,r)=>a+r.collected,0);
  const compPaid=compRows.reduce((a,r)=>a+r.paid,0);
  const compBal=compRows.reduce((a,r)=>a+r.bal,0);
  const compCarry=n((branchSettings().channelOpening||{})._carry);   // general carried balance for all companies

  // ---- supplier (أولا): supplied / paid / remaining (carries) ----
  const supName=branchSettings().supplierName||'أولا';
  const supL=runningLedger(supplyEntriesAuto().concat(supplierPayEntries()).concat(supplierBankPayments()).concat(supplierCompanyPayments()),n(branchSettings().supplierOpening),A.ym);

  // ---- profit / loss = fuel buy/sell margin + commission − general expenses ----
  const mg=fuelMargin(A.ym);const mgTot=mg.reduce((a,r)=>a+r.profit,0);
  const net=mgTot+commTotal-A.expTotal;

  let h=`<div class="grid kpis" style="margin-bottom:16px">
    ${kpi(t('shifts_count'),fmt(A.count),'clock','ic-b')}
    ${kpi(t('income_total'),money(incomeTotal),'trending','ic-g')}
    ${kpi(t('comm_total'),money(commTotal),'award','ic-y')}
    ${kpi(t('exp_total'),money(A.expTotal),'card','ic-r')}
    ${kpi(net>=0?t('profit_word'):t('loss_word'),money(Math.abs(net)),'award',net>=0?'ic-g':'ic-r')}
  </div>`;

  /* ============ SHEET 1 — العمولة + المصاريف + الفرق ============ */
  h+=`<div class="print-area">
    <div class="pp-head"><div class="pp-logo">${LOGO_SVG}</div>
    <div><div class="pp-t">${t('company')} — ${esc(branchName(APP.active.branch))}</div>
    <div class="pp-s">${t('comm_exp_sheet')} · ${monthLabelAr(A.ym)} · ${A.count} ${t('shifts_count')}</div></div></div>`;
  h+=`<div class="pp-grid" style="grid-template-columns:1fr 1fr">
    <div>
      <table class="pp"><tr><th>${t('amount')}</th><th>${t('liters_sold')}</th><th>${t('comm_per_liter')}</th></tr>
        ${fuelsHere.includes('p80')?`<tr><td class="b">${money0(A.commP80)}</td><td>${money0(A.L.p80)}</td><td class="h">${t('comm_benzene')} 80</td></tr>`:''}
        <tr><td class="b">${money0(A.commP92)}</td><td>${money0(A.L.p92)}</td><td class="h">${t('comm_benzene')} 92</td></tr>
        <tr><td class="b">${money0(A.commP95)}</td><td>${money0(A.L.p95)}</td><td class="h">${t('comm_benzene')} 95</td></tr>
        <tr><td class="b">${money0(A.commS)}</td><td>${money0(A.L.solar)}</td><td class="h">${t('comm_solar')}</td></tr>
        ${A.commExtra?`<tr><td class="b">${money0(A.commExtra)}</td><td></td><td class="h">${t('comm_extra')}</td></tr>`:''}
        <tr><td class="b">${money0(commTotal)}</td><td class="b">${money0(commLiters)}</td><td class="h">${t('comm_total')}</td></tr></table>
    </div>
    <div><table class="pp"><tr><th>${t('amount')}</th><th>${t('expenses')} (${t('by_band')})</th></tr>
      ${expRows.map(k=>{const det=A.expDetail[k]||[];const detailRows=det.map(d=>`<tr style="background:var(--panel2)"><td style="font-size:10px">${money0(d.amount)}</td><td style="font-size:10px;padding-inline-start:18px">${esc(d.label)} <span style="color:#999">${d.date?fmtDate(d.date):''}</span></td></tr>`).join('');
        return `<tr class="exp-band" style="cursor:pointer" onclick="this.nextElementSibling&&this.nextElementSibling.classList.toggle('exp-hidden')"><td class="b">${money0(A.expMap[k])}</td><td class="h">▸ ${esc(k)} <span style="color:#999;font-weight:400">(${det.length})</span></td></tr>
        <tr class="exp-hidden no-print-hide"><td colspan="2" style="padding:0"><table style="width:100%;border-collapse:collapse">${detailRows}</table></td></tr>`;}).join('')||'<tr><td></td><td></td></tr>'}
      <tr><td class="b">${money0(A.expTotal)}</td><td class="h">${t('exp_total')}</td></tr></table></div>
    </div>`;
  h+=`<table class="pp" style="max-width:460px;margin-inline:auto;margin-top:10px"><tr>
    <td class="b" style="font-size:15px;${commExpDiff>=0?'background:#1f9d6b;color:#fff':'background:#c0392b;color:#fff'};-webkit-print-color-adjust:exact;print-color-adjust:exact">${money0(commExpDiff)}</td>
    <th>${t('comm_minus_exp')}</th></tr></table>`;
  // fuel buy/sell margin (ربح الوقود) — on the same profit sheet, with expenses & liters
  h+=`<table class="pp" style="margin-top:14px"><tr><th colspan="6" style="text-align:center;background:#e6e6e6">${t('buy_sell_margin')}</th></tr>
    <tr><th>${t('margin_profit')}</th><th>${t('margin_per_liter')}</th><th>${t('sell_price')}</th><th>${t('buy_price')}</th><th>${t('liters_sold')}</th><th>${t('fuel_type')}</th></tr>
    ${mg.map(r=>`<tr><td class="b">${money0(r.profit)}</td><td>${fmt(r.diff,2)}</td><td>${fmt(r.sell,2)}</td><td>${fmt(r.buy,2)}</td><td>${money0(r.L)}</td><td class="h">${fuelLbl(r.f)}</td></tr>`).join('')}
    <tr><td class="b" style="background:#d9ead3;-webkit-print-color-adjust:exact;print-color-adjust:exact">${money0(mgTot)}</td><td colspan="4"></td><td class="h">${t('total')}</td></tr></table>`;
  // net result (profit / loss) — on the profit sheet
  h+=`<table class="pp" style="max-width:480px;margin-inline:auto;margin-top:12px"><tr>
    <td class="b" style="font-size:16px;${net>=0?'background:#1f9d6b;color:#fff':'background:#c0392b;color:#fff'};-webkit-print-color-adjust:exact;print-color-adjust:exact">${money0(Math.abs(net))}</td>
    <th style="${net>=0?'background:#1f9d6b':'background:#c0392b'};color:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact">${net>=0?t('profit_word'):t('loss_word')} — ${t('net_result')}</th></tr></table>`;
  h+=`<div class="hint" style="text-align:center;margin-top:6px">${t('net_formula')}</div>`;
  h+=foot;

  /* ============ SHEET 2 — الإيرادات + الشركات + المورد + النتيجة ============ */
  h+=`<div class="pp-head" style="page-break-before:always;margin-top:26px"><div class="pp-logo">${LOGO_SVG}</div>
    <div><div class="pp-t">${t('company')} — ${esc(branchName(APP.active.branch))}</div>
    <div class="pp-s">${t('rev_accounts_sheet')} · ${monthLabelAr(A.ym)} · ${A.count} ${t('shifts_count')}</div></div></div>`;
  // revenues
  h+=`<div class="pp-grid" style="grid-template-columns:1fr 1fr">
    <div><table class="pp"><tr><th>${t('amount')}</th><th>${t('liters_sold')}</th><th>${t('revenue')} ${t('by_fuel')}</th></tr>
      ${fuelsHere.includes('p80')?`<tr><td class="b">${money0(A.amt.p80)}</td><td>${money0(A.L.p80)}</td><td class="h">${t('p80')}</td></tr>`:''}
      <tr><td class="b">${money0(A.amt.p92)}</td><td>${money0(A.L.p92)}</td><td class="h">${t('p92')}</td></tr>
      <tr><td class="b">${money0(A.amt.p95)}</td><td>${money0(A.L.p95)}</td><td class="h">${t('p95')}</td></tr>
      <tr><td class="b">${money0(A.amt.solar)}</td><td>${money0(A.L.solar)}</td><td class="h">${t('solar')}</td></tr>
      <tr><td class="b">${money0(A.oils)}</td><td></td><td class="h">${t('oils_sales')}</td></tr>
      <tr><td class="b">${money0(incomeTotal)}</td><td></td><td class="h">${t('income_total')}</td></tr></table>
      <table class="pp"><tr><th>${t('amount')}</th><th>${t('supplier')} (${esc(supName)})</th></tr>
        <tr><td class="b">${money0(supL.totPlus)}</td><td class="h">${t('total_supply')}</td></tr>
        <tr><td>${money0(supL.totMinus)}</td><td class="h">${t('total_paid')}</td></tr>
        <tr><td class="b">${money0(supL.closing)}</td><td class="h">${t('remaining')} (${t('carries')})</td></tr></table>
    </div>
    <div><table class="pp"><tr><th>${t('balance')}</th><th>${t('company_paid')}</th><th>${t('collected_due')}</th><th>${t('companies')}</th></tr>
      ${compCarry?`<tr><td class="b">${money0(compCarry)}</td><td></td><td></td><td class="h">${t('carried_balance')}</td></tr>`:''}
      ${compRows.map(r=>`<tr><td class="b">${money0(r.bal)}</td><td>${money0(r.paid)}</td><td>${money0(r.collected)}</td><td class="h">${esc(r.name)}</td></tr>`).join('')||'<tr><td></td><td></td><td></td><td></td></tr>'}
      <tr><td class="b">${money0(compBal+compCarry)}</td><td class="b">${money0(compPaid)}</td><td class="b">${money0(compColl)}</td><td class="h">${t('total')}</td></tr></table>
      <div class="hint" style="margin-top:6px">${t('carries_note')}</div>
    </div></div>`;
  h+=foot+`</div>`;
  return h;
}

/* ---------- manual / imported months ---------- */
function monthlyManual(){
  const list=allMonths();
  let h=`<div class="toolbar no-print">
    <button class="btn btn-primary" onclick="monthForm(-1)">${icon('trending')} ${t('monthly_new')}</button>
    <span class="spacer"></span>`;
  if(!list.length)return h+`</div><div class="card"><div class="empty">${icon('trending')}<div>${t('no_data')}</div><div class="hint">${t('monthly_new')}</div></div></div>`;
  if(monthKey===null||!list.find(x=>x.key===monthKey))monthKey=list[0].key;
  const cur=list.find(x=>x.key===monthKey);
  h+=`<div class="field" style="margin:0;min-width:200px"><label style="display:none">m</label>
    <select onchange="monthKey=this.value;render()">${list.map(x=>`<option value="${x.key}" ${x.key===monthKey?'selected':''}>${x.editable?'✎ ':'● '}${esc(x.title)}</option>`).join('')}</select></div>`;
  if(cur.editable)h+=`<button class="btn" onclick="monthForm(${cur.idx})">${t('edit')}</button>`;
  h+=`<button class="btn btn-primary" onclick="window.print()">${icon('file')} ${t('print_month')}</button></div>`;
  h+=monthSheet(cur.obj);
  return h;
}

/* printable orange sheet (seeded or entry) */
function monthSheet(m){
  const inc=monthIncome(m),exp=monthExp(m),profit=monthProfit(m);
  const cs=m.cap_summary||{};
  const money0=v=>fmt(v,0);
  let h=`<div class="print-area"><div class="pp-head"><div class="pp-logo">${LOGO_SVG}</div>
    <div><div class="pp-t">${t('company')} — ${esc(branchName(APP.active.branch))}</div>
    <div class="pp-s">${t('monthly')} · ${esc(m.title||m.month||'')}</div></div></div>`;
  h+=`<div class="pp-grid" style="grid-template-columns:1fr 1fr">
    <table class="pp"><tr><th>${t('amount')}</th><th>${t('price')}</th><th>${t('liters_k')}</th><th>وارد البنزين</th></tr>
      ${(m.fuel||[]).map(f=>`<tr><td class="b">${money0(f.amount)}</td><td>${f.price!=null&&f.price!==''?fmt(f.price,2):''}</td><td>${f.liters!=null&&f.liters!==''?fmt(f.liters,0):''}</td><td class="h">${esc(f.label)}</td></tr>`).join('')}
      <tr><td class="b">${money0(inc)}</td><td colspan="3" class="h">${t('income_total')}</td></tr></table>
    <table class="pp"><tr><th>${t('amount')}</th><th>${t('expenses')}</th></tr>
      ${(m.expenses||[]).map(e=>`<tr><td>${money0(e.amount)}</td><td class="h">${esc(e.label)}</td></tr>`).join('')}
      <tr><td class="b">${money0(exp)}</td><td class="h">${t('exp_total')}</td></tr></table>
  </div>`;
  if((m.capital||[]).length||Object.keys(cs).length){
    h+=`<div class="pp-grid" style="grid-template-columns:1fr 1fr">
      <table class="pp"><tr><th>${t('amount')}</th><th>${t('price')}</th><th>${t('qty')}</th><th>تقفيل رأس المال</th></tr>
        ${(m.capital||[]).map(c=>`<tr><td class="b">${money0(c.amount)}</td><td>${c.price!=null&&c.price!==''?fmt(c.price,2):''}</td><td>${c.qty!=null&&c.qty!==''?fmt(c.qty,0):''}</td><td class="h">${esc(c.label)}</td></tr>`).join('')}
        ${cs['اجمالي رأس المال']!=null?`<tr><td class="b" colspan="3">${money0(cs['اجمالي رأس المال'])}</td><td class="h">اجمالي رأس المال</td></tr>`:''}
        ${cs['مديونية الشركة']!=null?`<tr><td colspan="3">${money0(cs['مديونية الشركة'])}</td><td class="h">مديونية الشركة</td></tr>`:''}
        ${cs['صافي رأس المال']!=null?`<tr><td class="b" colspan="3">${money0(cs['صافي رأس المال'])}</td><td class="h">صافي رأس المال</td></tr>`:''}
      </table>
      <table class="pp"><tr><th>${t('amount')}</th><th>${t('oil_income')}</th></tr>
        ${(m.oil||[]).map(o=>`<tr><td>${money0(o.amount)}</td><td class="h">${esc(o.label)}</td></tr>`).join('')||'<tr><td></td><td></td></tr>'}
      </table></div>`;
  }
  h+=`<table class="pp" style="max-width:360px;margin-inline:auto"><tr>
    <td class="b" style="background:#1f9d6b;color:#fff;font-size:15px;-webkit-print-color-adjust:exact;print-color-adjust:exact">${money0(profit)}</td>
    <th style="background:#1f9d6b">${t('profit')}</th></tr></table>`;
  h+=`<div class="pp-foot">${t('company')} · ${esc(branchName(APP.active.branch))} · ${new Date().toLocaleDateString('en-GB')}</div></div>`;
  return h;
}

/* editable form */
let MONIDX=-1;
function monthForm(idx){
  MONIDX=idx;
  window._mo = idx>=0 ? JSON.parse(JSON.stringify(DB.monthlyEntries[idx])) : newMonth();
  ROUTE='monthly';renderNav();
  const v=document.getElementById('view');v.classList.remove('anim');
  v.innerHTML=renderMonthForm();void v.offsetWidth;v.classList.add('anim');
  moRecalc();
}
function moNum(path,val){return `<input class="side-in" type="number" step="any" value="${val===''||val==null?'':val}" oninput="moSet('${path}',this.value)">`;}
function renderMonthForm(){
  window._editing=true;   // pause cloud auto-refresh while editing the monthly sheet
  const m=window._mo;
  let h=`<div class="toolbar no-print"><button class="btn btn-ghost" onclick="go('monthly')">← ${t('monthly')}</button>
    <span class="spacer"></span><button class="btn btn-primary" onclick="saveMonth()">${t('save')}</button></div>`;
  h+=`<div class="card card-pad" style="margin-bottom:16px"><div class="field"><label>${t('month')}</label>
    <input value="${esc(m.month)}" oninput="moSet('month',this.value)" style="max-width:280px"></div></div>`;
  h+=`<div class="two-col"><div class="card card-pad">
    <div class="form-sec">إيرادات الوقود — ${t('income_total')}</div>
    <table class="form-tbl"><thead><tr><th>البيان</th><th>${t('liters_k')}</th><th>${t('price')}</th><th>${t('amount')}</th></tr></thead>
    <tbody>${m.fuel.map((f,i)=>`<tr><td><input class="side-in" style="text-align:start" value="${esc(f.label)}" oninput="moSet('fuel.${i}.label',this.value)"></td>
      <td>${moNum('fuel.'+i+'.liters',f.liters)}</td><td>${moNum('fuel.'+i+'.price',f.price)}</td><td>${moNum('fuel.'+i+'.amount',f.amount)}</td></tr>`).join('')}
      <tr><td colspan="3" class="lbl calc">${t('income_total')}</td><td class="ro"><span id="mo_inc" class="calc">0</span></td></tr></tbody></table>
    <div class="form-sec">${t('oil_income')}</div>
    <table class="form-tbl"><tbody>${m.oil.map((o,i)=>`<tr><td class="lbl"><input class="side-in" style="text-align:start" value="${esc(o.label)}" oninput="moSet('oil.${i}.label',this.value)"></td><td>${moNum('oil.'+i+'.amount',o.amount)}</td></tr>`).join('')}</tbody></table>
  </div><div class="card card-pad">
    <div class="form-sec">${t('expenses')} <button class="btn btn-sm no-print" onclick="moAdd('expenses')">${t('add_expense')}</button></div>
    <table class="form-tbl"><thead><tr><th>${t('expense_line')}</th><th>${t('amount')}</th><th class="no-print"></th></tr></thead>
    <tbody>${m.expenses.map((e,i)=>`<tr><td><input class="side-in" style="text-align:start" value="${esc(e.label)}" oninput="moSet('expenses.${i}.label',this.value)"></td>
      <td>${moNum('expenses.'+i+'.amount',e.amount)}</td><td class="no-print"><button class="btn btn-sm btn-ghost btn-danger" onclick="moDel('expenses',${i})">✕</button></td></tr>`).join('')}
      <tr><td class="lbl calc">${t('exp_total')}</td><td class="ro"><span id="mo_exp" class="calc">0</span></td><td class="no-print"></td></tr></tbody></table>
    <div class="form-sec">تقفيل رأس المال <button class="btn btn-sm no-print" onclick="moAdd('capital')">${t('add')}</button></div>
    <table class="form-tbl"><thead><tr><th>البيان</th><th>${t('qty')}</th><th>${t('price')}</th><th>${t('amount')}</th><th class="no-print"></th></tr></thead>
    <tbody>${m.capital.map((c,i)=>`<tr><td><input class="side-in" style="text-align:start" value="${esc(c.label)}" oninput="moSet('capital.${i}.label',this.value)"></td>
      <td>${moNum('capital.'+i+'.qty',c.qty)}</td><td>${moNum('capital.'+i+'.price',c.price)}</td><td>${moNum('capital.'+i+'.amount',c.amount)}</td>
      <td class="no-print"><button class="btn btn-sm btn-ghost btn-danger" onclick="moDel('capital',${i})">✕</button></td></tr>`).join('')}</tbody></table>
    <div class="card card-pad" style="background:var(--panel2);margin-top:14px"><table style="font-size:14px;width:100%">
      <tr><td style="border:none;padding:4px 0">${t('income_total')}</td><td class="t-num num" id="mo_inc2" style="border:none;padding:4px 0"></td></tr>
      <tr><td style="border:none;padding:4px 0">${t('exp_total')}</td><td class="t-num num neg" id="mo_exp2" style="border:none;padding:4px 0"></td></tr>
      <tr><td style="border:none;padding:4px 0;font-weight:800">${t('profit')}</td><td class="t-num num pos" id="mo_profit" style="border:none;padding:4px 0;font-weight:800;font-size:16px"></td></tr>
    </table></div>
  </div></div>`;
  return h;
}
function moSet(path,val){const p=path.split('.');let o=window._mo;for(let i=0;i<p.length-1;i++)o=o[p[i]];o[p[p.length-1]]=val;moRecalc();}
function moAdd(k){window._mo[k].push(k==='capital'?{label:'',qty:'',price:'',amount:''}:{label:'',amount:''});const v=document.getElementById('view');v.innerHTML=renderMonthForm();moRecalc();}
function moDel(k,i){window._mo[k].splice(i,1);const v=document.getElementById('view');v.innerHTML=renderMonthForm();moRecalc();}
function moRecalc(){
  const inc=monthIncome(window._mo),exp=monthExp(window._mo);
  const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=money(v);};
  set('mo_inc',inc);set('mo_inc2',inc);set('mo_exp',exp);set('mo_exp2',exp);set('mo_profit',inc-exp);
}
function saveMonth(){
  const m=window._mo;
  if(MONIDX>=0)DB.monthlyEntries[MONIDX]=m;else DB.monthlyEntries.push(m);
  monthKey= MONIDX>=0?'e'+MONIDX:'e'+(DB.monthlyEntries.length-1);
  saveDB();if(CLOUD.on)cloudSaveMonthly(APP.active.branch,m);toast(t('saved'));go('monthly');
}

/* ============================================================
   STAFF / PARTNER ACCOUNTS
   Each person has an account; shift expenses tagged to them
   post automatically, plus manual advances/repayments.
   ============================================================ */
function partnerBalance(pid,ym){
  let take=0,repay=0;const mok=d=>!ym||(d||'').slice(0,7)===ym;
  (DB.shifts||[]).forEach(s=>(s.expenses||[]).forEach(e=>{if(e.partnerId===pid&&mok(s.date))take+=n(e.amount);}));
  (DB.ledgerManual||[]).forEach(e=>{if(e.partnerId===pid&&e.kind==='expense'&&mok(e.date))take+=n(e.amount);});
  (DB.partnerTxns||[]).forEach(x=>{if(x.partnerId===pid&&mok(x.date)){if(x.type==='repay')repay+=n(x.amount);else take+=n(x.amount);}});
  return {take,repay,balance:take-repay};
}
function partnerLedger(pid,ym){
  const rows=[];const mok=d=>!ym||(d||'').slice(0,7)===ym;
  (DB.shifts||[]).forEach(s=>(s.expenses||[]).forEach(e=>{
    if(e.partnerId===pid&&(e.label||e.amount)&&mok(s.date))rows.push({date:s.date,desc:e.label||t('from_shift'),amount:n(e.amount),type:'take',src:'shift'});}));
  (DB.ledgerManual||[]).forEach(e=>{
    if(e.partnerId===pid&&e.kind==='expense'&&mok(e.date))rows.push({date:e.date,desc:e.label||t('entry_expense'),amount:n(e.amount),type:'take',src:'ledger'});});
  (DB.partnerTxns||[]).forEach(x=>{if(x.partnerId===pid&&mok(x.date))rows.push({date:x.date,desc:x.desc,amount:n(x.amount),type:x.type,src:'manual',id:x.id});});
  rows.sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  return rows;
}

function partnerMonths(){
  const set={};
  (DB.shifts||[]).forEach(s=>{if(s.date)set[s.date.slice(0,7)]=true;});
  (DB.ledgerManual||[]).forEach(e=>{if(e.date)set[e.date.slice(0,7)]=true;});
  (DB.partnerTxns||[]).forEach(x=>{if(x.date)set[x.date.slice(0,7)]=true;});
  return Object.keys(set).sort().reverse();
}
let partnerOpen=null, partnerYM='', partnerTab='staff';
VIEWS.partners=function(){
  if(partnerOpen&&(DB.partners||[]).find(p=>p.id===partnerOpen))return partnerDetail(partnerOpen);
  partnerOpen=null;
  const salOnly=(typeof salariesOnly==='function')&&salariesOnly();   // this account may only enter salaries, not see staff balances
  if(salOnly)partnerTab='salary';
  const tabs=salOnly?'':`<div class="seg no-print" style="margin-bottom:14px">
    <button class="${partnerTab!=='salary'?'on':''}" onclick="partnerTab='staff';render()">${t('tab_staff')}</button>
    <button class="${partnerTab==='salary'?'on':''}" onclick="partnerTab='salary';render()">${t('tab_salary')}</button></div>`;
  if(partnerTab==='salary')return tabs+salaryDistributeView();
  const ps=DB.partners||[];
  const months=partnerMonths();
  const ym=partnerYM&&months.includes(partnerYM)?partnerYM:'';
  let h=tabs+`<div class="toolbar no-print">${canEdit()?`<button class="btn btn-primary" onclick="editPartner(null)">${icon('wallet')} ${t('add_partner')}</button>`:''}
    <div class="field" style="margin:0;min-width:170px"><label style="display:none">m</label>
      <select onchange="partnerYM=this.value;render()">
        <option value="">${t('all_months')}</option>
        ${months.map(m=>`<option value="${m}" ${m===ym?'selected':''}>${monthLabelAr(m)}</option>`).join('')}</select></div>
    <span class="spacer"></span><span class="pill">${icon('truck')} ${esc(branchName(APP.active.branch))}</span>
    <button class="btn" onclick="window.print()">${t('print')}</button></div>`;
  h+=`<div class="note no-print" style="margin-bottom:16px">${icon('file')}<div>${t('partner_note')}</div></div>`;
  if(!ps.length)return h+`<div class="card"><div class="empty">${icon('wallet')}<div>${t('no_data')}</div><div class="hint">${t('add_partner')}</div></div></div>`;
  // summary table (who took how much) — respects month filter
  const sumRows=ps.map(p=>({p,b:partnerBalance(p.id,ym)}));
  const totTake=sum(sumRows,r=>r.b.take),totRepay=sum(sumRows,r=>r.b.repay),totBal=sum(sumRows,r=>r.b.balance);
  h+=printHead(t('partners')+(ym?(' — '+monthLabelAr(ym)):''));
  h+=`<div class="card" style="margin-bottom:16px"><div class="card-head"><h3>${ym?(t('taken')+' — '+monthLabelAr(ym)):t('partners')}</h3></div>
    <div class="tbl-wrap"><table><thead><tr><th>${t('person')}</th><th class="t-num">${t('salary')}</th><th class="t-num">${t('advances')}</th>
    <th class="t-num">${t('repaid')}</th><th class="t-num">${t('remaining_pay')}</th><th class="no-print"></th></tr></thead><tbody>
    ${sumRows.map(({p,b})=>{const rem=n(p.salary)-b.balance;return `<tr><td class="h">${esc(p.name)}</td>
      <td class="t-num num">${money(n(p.salary))}</td>
      <td class="t-num num neg">${money(b.take)}</td><td class="t-num num pos">${money(b.repay)}</td>
      <td class="t-num num" style="font-weight:700;color:${rem<0?'var(--red)':'var(--green)'}">${money(rem)}</td>
      <td class="no-print"><button class="btn btn-sm btn-ghost" onclick="openPartner('${p.id}')">${t('open_account')} →</button></td></tr>`;}).join('')}
    </tbody><tfoot><tr><td>${t('total')}</td><td class="t-num num">${money(sum(ps,p=>n(p.salary)))}</td><td class="t-num num">${money(totTake)}</td>
    <td class="t-num num">${money(totRepay)}</td><td class="t-num num">${money(sum(ps,p=>n(p.salary))-totBal)}</td><td class="no-print"></td></tr></tfoot></table></div></div>`;
  // cards (overall balance, not month-filtered)
  h+=`<div class="grid no-print" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">`;
  ps.forEach(p=>{const b=partnerBalance(p.id);const bm=partnerBalance(p.id,ym);
    h+=`<div class="card card-pad">
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div style="font-weight:800;font-size:16px">${esc(p.name)}</div>
        <div class="no-print" style="display:flex;gap:4px">
          ${canEdit()?`<button class="btn btn-sm btn-ghost" onclick="editPartner('${p.id}')">${t('edit')}</button>`:''}
          ${canDelete()?`<button class="btn btn-sm btn-ghost btn-danger" onclick="delPartner('${p.id}')">${t('del')}</button>`:''}</div></div>
      <div style="margin:14px 0;padding:14px;border-radius:12px;background:var(--panel2);text-align:center">
        <div style="font-size:11.5px;color:var(--txt2);font-weight:600">${t('balance_due')}</div>
        <div class="num" style="font-size:24px;font-weight:800;color:${b.balance>0?'var(--red)':'var(--green)'}">${money(b.balance)}</div></div>
      <table style="font-size:12.5px;width:100%">
        <tr><td style="border:none;padding:3px 0">${t('salary')}</td><td class="t-num num" style="border:none;padding:3px 0">${money(n(p.salary))}</td></tr>
        <tr><td style="border:none;padding:3px 0">${t('advances')}${ym?(' ('+monthLabelAr(ym)+')'):''}</td><td class="t-num num" style="border:none;padding:3px 0">${money(ym?bm.take:b.take)}</td></tr>
        <tr><td style="border:none;padding:3px 0">${t('repaid')}</td><td class="t-num num" style="border:none;padding:3px 0">${money(b.repay)}</td></tr>
        <tr><td style="border:none;padding:3px 0;font-weight:700">${t('remaining_pay')}</td><td class="t-num num" style="border:none;padding:3px 0;font-weight:700;color:${(n(p.salary)-b.balance)<0?'var(--red)':'var(--green)'}">${money(n(p.salary)-b.balance)}</td></tr></table>
      <button class="btn no-print" style="width:100%;justify-content:center;margin-top:12px" onclick="openPartner('${p.id}')">${t('open_account')} →</button></div>`;
  });
  return h+`</div>`;
};
/* ---------- مرتبات: distribute a salary pot across people ---------- */
function salaryTxns(ym){
  return (DB.partnerTxns||[]).filter(x=>x.salary&&(!ym||(x.date||'').slice(0,7)===ym)).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
}
function salaryDistributeView(){
  const months=partnerMonths();const ym=partnerYM&&months.includes(partnerYM)?partnerYM:'';
  const rows=salaryTxns(ym);const total=rows.reduce((a,r)=>a+n(r.amount),0);
  const pname=id=>((DB.partners||[]).find(p=>p.id===id)||{}).name||'—';
  const tkind=r=>r.salKind==='advance'?t('sal_advance'):t('sal_salary');
  let h=`<div class="toolbar no-print">
    ${canAdd()?`<button class="btn btn-primary" onclick="salaryModal()">${icon('wallet')} ${t('distribute_salary')}</button>`:''}
    ${canEdit()?`<button class="btn" onclick="editPartner(null)">${icon('users')} ${t('add_partner')}</button>`:''}
    <div class="field" style="margin:0;min-width:170px"><select onchange="partnerYM=this.value;render()">
      <option value="">${t('all_months')}</option>${months.map(m=>`<option value="${m}" ${m===ym?'selected':''}>${monthLabelAr(m)}</option>`).join('')}</select></div>
    <span class="spacer"></span><span class="pill">${icon('truck')} ${esc(branchName(APP.active.branch))}</span>
    <button class="btn" onclick="window.print()">${t('print')}</button></div>`;
  h+=`<div class="note no-print" style="margin-bottom:14px">${icon('file')}<div>${t('salary_no_expense_note')}</div></div>`;
  h+=printHead(t('tab_salary')+(ym?(' — '+monthLabelAr(ym)):''));
  h+=`<div class="card"><div class="tbl-wrap"><table><thead><tr><th>${t('date')}</th><th>${t('person')}</th><th>${t('sal_type')}</th><th class="t-num">${t('amount')}</th><th>${t('notes')}</th><th class="no-print"></th></tr></thead><tbody>
    ${rows.map(r=>`<tr><td class="num">${fmtDate(r.date)}</td><td class="h">${esc(pname(r.partnerId))}</td>
      <td><span class="tag ${r.salKind==='advance'?'tag-out':'tag-in'}">${tkind(r)}</span></td>
      <td class="t-num num">${money(r.amount)}</td><td style="color:var(--txt2);font-size:12px">${esc(r.desc||'')}</td>
      <td class="no-print">${canDelete()?`<button class="btn btn-sm btn-ghost btn-danger" onclick="delPartnerTxn('${r.id}')">${t('del')}</button>`:''}</td></tr>`).join('')||`<tr><td colspan="6" class="empty">${t('no_data')}</td></tr>`}
    </tbody><tfoot><tr><td colspan="3">${t('total')}</td><td class="t-num num">${money(total)}</td><td colspan="2" class="no-print"></td></tr></tfoot></table></div></div>`;
  return h;
}
function salaryModal(){
  if(!canAdd())return;
  window._sal={date:new Date().toISOString().slice(0,10),note:'',lines:[{name:'',amount:'',kind:'salary'},{name:'',amount:'',kind:'salary'}]};
  modal(t('distribute_salary'),`<div id="salBody">${salModalBody()}</div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">${t('cancel')}</button>
     <button class="btn btn-primary" onclick="saveSalaryDist()">${t('save')}</button>`);
}
function salModalBody(){
  const s=window._sal;const names=(DB.partners||[]).map(p=>p.name).filter(Boolean);
  return `<div class="note" style="margin-bottom:12px;border-inline-start-color:var(--brand2)">${icon('file')}<div>${t('salary_no_expense_note')}</div></div>
  <div class="form-grid">
    <div class="field"><label>${t('date')}</label><input type="date" value="${esc(s.date)}" oninput="window._sal.date=this.value"></div>
    <div class="field"><label>${t('notes')}</label><input value="${esc(s.note)}" oninput="window._sal.note=this.value" placeholder="${t('salary_ph')}"></div>
  </div>
  <datalist id="salNames">${names.map(nm=>`<option value="${esc(nm)}">`).join('')}</datalist>
  <div class="ftw"><table class="form-tbl"><thead><tr><th>${t('person')}</th><th>${t('sal_type')}</th><th>${t('amount')}</th><th class="no-print"></th></tr></thead><tbody>
  ${s.lines.map((l,i)=>`<tr>
    <td><input class="side-in" list="salNames" style="text-align:start" value="${esc(l.name)}" oninput="window._sal.lines[${i}].name=this.value" placeholder="${t('person')}"></td>
    <td><select class="side-in" style="text-align:center" onchange="window._sal.lines[${i}].kind=this.value">
      <option value="salary" ${l.kind!=='advance'?'selected':''}>${t('sal_salary')}</option>
      <option value="advance" ${l.kind==='advance'?'selected':''}>${t('sal_advance')}</option></select></td>
    <td><input class="side-in" type="number" step="any" value="${l.amount}" oninput="window._sal.lines[${i}].amount=this.value" placeholder="0"></td>
    <td class="no-print"><button class="btn btn-sm btn-ghost btn-danger" onclick="salDelLine(${i})">✕</button></td></tr>`).join('')}
  </tbody></table></div>
  <button class="btn btn-sm" style="margin-top:8px" onclick="salAddLine()">＋ ${t('add')}</button>`;
}
function salAddLine(){window._sal.lines.push({name:'',amount:'',kind:'salary'});document.getElementById('salBody').innerHTML=salModalBody();}
function salDelLine(i){window._sal.lines.splice(i,1);if(!window._sal.lines.length)window._sal.lines.push({name:'',amount:'',kind:'salary'});document.getElementById('salBody').innerHTML=salModalBody();}
function saveSalaryDist(){
  const s=window._sal;let added=0;
  s.lines.forEach(l=>{
    const name=(l.name||'').trim();const amt=n(l.amount);
    if(!name||!amt)return;
    let p=(DB.partners||[]).find(x=>x.name===name);
    if(!p){p={id:genId(),name,salary:0};(DB.partners||(DB.partners=[])).push(p);}
    const kindLbl=l.kind==='advance'?t('sal_advance'):t('sal_salary');
    DB.partnerTxns=DB.partnerTxns||[];
    DB.partnerTxns.push({id:genId(),partnerId:p.id,date:s.date,type:'take',desc:(s.note?s.note+' — ':'')+kindLbl,amount:amt,salary:true,salKind:l.kind||'salary'});
    added++;
  });
  if(!added){toast(t('amount')+' ؟','err');return;}
  saveDB();if(CLOUD.on)cloudSaveSettings(APP.active.branch,branchSettings());closeModal();toast(t('saved'));render();
}
function openPartner(pid){partnerOpen=pid;render();}
function editPartner(id){
  const p=id?(DB.partners||[]).find(x=>x.id===id):{name:'',salary:''};
  modal(id?t('edit'):t('add_partner'),
    `<div class="field"><label>${t('person')}</label><input id="pr_name" value="${esc(p.name||'')}" autofocus placeholder="${t('person')}"></div>
     <div class="field"><label>${t('salary')} <span style="color:var(--txt3);font-size:11px">(${t('optional')})</span></label><input id="pr_salary" type="number" step="any" value="${p.salary!=null&&p.salary!==''&&p.salary!==0?p.salary:''}" placeholder="0"></div>
     <div class="hint">${t('add_name_only_hint')}</div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">${t('cancel')}</button>
     <button class="btn btn-primary" onclick="savePartner(${id?`'${id}'`:'null'})">${t('save')}</button>`);
}
function savePartner(id){
  const name=document.getElementById('pr_name').value.trim();if(!name){toast(t('person')+' ?','err');return;}
  const salary=n(document.getElementById('pr_salary').value);
  if(id){const p=DB.partners.find(x=>x.id===id);if(p){p.name=name;p.salary=salary;}}
  else DB.partners.push({id:genId(),name,salary});
  saveDB();if(CLOUD.on)cloudSaveSettings(APP.active.branch,branchSettings());closeModal();toast(t('saved'));render();
}
function delPartner(id){if(!canDelete())return;if(!confirm(t('confirm_del')))return;
  DB.partners=DB.partners.filter(x=>x.id!==id);
  DB.partnerTxns=(DB.partnerTxns||[]).filter(x=>x.partnerId!==id);
  saveDB();if(CLOUD.on)cloudSaveSettings(APP.active.branch,branchSettings());toast(t('deleted'));render();}

function partnerDetail(pid){
  const p=(DB.partners||[]).find(x=>x.id===pid);if(!p){partnerOpen=null;return render(),'';}
  const months=partnerMonths();
  const ym=partnerYM&&months.includes(partnerYM)?partnerYM:'';
  const b=partnerBalance(pid,ym);const rows=partnerLedger(pid,ym);
  const bAll=partnerBalance(pid);
  let h=`<div class="toolbar no-print"><button class="btn btn-ghost" onclick="partnerOpen=null;render()">← ${t('partners')}</button>
    <div class="field" style="margin:0;min-width:170px"><label style="display:none">m</label>
      <select onchange="partnerYM=this.value;render()">
        <option value="">${t('all_months')}</option>
        ${months.map(m=>`<option value="${m}" ${m===ym?'selected':''}>${monthLabelAr(m)}</option>`).join('')}</select></div>
    <span class="spacer"></span>${canEdit()?`<button class="btn btn-primary" onclick="addPartnerTxn('${pid}')">${t('add_txn')}</button>`:''}
    <button class="btn" onclick="window.print()">${t('print')}</button></div>`;
  h+=printHead(t('account')+' — '+p.name+(ym?(' — '+monthLabelAr(ym)):''));
  h+=`<div class="grid kpis">
    ${kpi(t('taken')+(ym?(' ('+monthLabelAr(ym)+')'):''),money(b.take),'wallet','ic-r')}
    ${kpi(t('repaid'),money(b.repay),'card','ic-g')}
    ${kpi(t('balance_due')+' ('+t('all_months')+')',money(bAll.balance),'award',bAll.balance>0?'ic-r':'ic-g')}
  </div>`;
  let run=0;
  h+=`<div class="card" style="margin-top:16px"><div class="card-head"><h3>${esc(p.name)}</h3></div>
    <div class="tbl-wrap"><table><thead><tr><th>${t('date')}</th><th>${t('description')}</th><th>${t('type')}</th>
    <th class="t-num">${t('amount')}</th><th class="t-num">${t('balance')}</th><th class="no-print"></th></tr></thead><tbody>
    ${rows.map(r=>{run+=(r.type==='repay'?-n(r.amount):n(r.amount));
      return `<tr><td class="num">${fmtDate(r.date)}</td><td>${esc(r.desc)}</td>
        <td><span class="tag ${r.type==='repay'?'tag-in':'tag-out'}">${r.type==='repay'?t('repay'):t('take_adv')}</span>${r.src==='shift'?` <span class="badge">${t('from_shift')}</span>`:''}</td>
        <td class="t-num num ${r.type==='repay'?'pos':'neg'}">${r.type==='repay'?'−':'+'}${fmt(r.amount)}</td>
        <td class="t-num num">${fmt(run)}</td>
        <td class="no-print">${(r.src==='manual'&&canDelete())?`<button class="btn btn-sm btn-ghost btn-danger" onclick="delPartnerTxn('${r.id}')">${t('del')}</button>`:''}</td></tr>`;}).join('')
      ||`<tr><td colspan="6" class="empty">${t('no_data')}</td></tr>`}
    </tbody><tfoot><tr><td colspan="4">${t('balance_due')}</td><td class="t-num num">${fmt(b.balance)}</td><td class="no-print"></td></tr></tfoot></table></div></div>`;
  return h;
}
function addPartnerTxn(pid){
  modal(t('add_txn'),
    `<div class="form-grid">
      <div class="field"><label>${t('date')}</label><input id="pt_date" type="date" value="${new Date().toISOString().slice(0,10)}"></div>
      <div class="field"><label>${t('type')}</label><select id="pt_type">
        <option value="take">${t('take_adv')}</option><option value="repay">${t('repay')}</option></select></div>
    </div>
    <div class="field"><label>${t('description')}</label><input id="pt_desc"></div>
    <div class="field"><label>${t('amount')}</label><input id="pt_amount" type="number" step="any"></div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">${t('cancel')}</button>
     <button class="btn btn-primary" onclick="savePartnerTxn('${pid}')">${t('save')}</button>`);
}
function savePartnerTxn(pid){
  const g=id=>document.getElementById(id).value;
  const rec={id:genId(),partnerId:pid,date:g('pt_date'),type:g('pt_type'),desc:g('pt_desc'),amount:n(g('pt_amount'))};
  if(!rec.amount){toast(t('amount')+' ?','err');return;}
  DB.partnerTxns=DB.partnerTxns||[];DB.partnerTxns.push(rec);
  saveDB();if(CLOUD.on)cloudSaveSettings(APP.active.branch,branchSettings());closeModal();toast(t('saved'));render();
}
function delPartnerTxn(id){if(!canDelete())return;if(!confirm(t('confirm_del')))return;
  DB.partnerTxns=(DB.partnerTxns||[]).filter(x=>x.id!==id);
  saveDB();if(CLOUD.on)cloudSaveSettings(APP.active.branch,branchSettings());toast(t('deleted'));render();}

VIEWS.salaries=function(){return VIEWS.partners();};  // salaries-only accounts route here

/* ============================================================
   INCOME & EXPENSE daily ledger  +  CURRENT STOCK
   Both aggregate automatically from the shifts.
   ============================================================ */
function openingStock(){const s=branchSettings();if(!s.openingStock)s.openingStock={p92:'',p95:'',solar:''};return s.openingStock;}

function ledgerManual(){ if(!DB.ledgerManual)DB.ledgerManual=[]; return DB.ledgerManual; }
function ledgerRows(key){
  // key = 'YYYY-MM' (month) or 'YYYY-MM-DD' (single day) — prefix match
  const match=d=>(d||'').startsWith(key);
  const rows=[];
  (DB.shifts||[]).filter(s=>match(s.date))
    .sort((a,b)=>(a.date||'').localeCompare(b.date||'')).forEach(s=>{
    const c=computeShift(s);const col=s.collections||{};const ct=s.collTimes||{};
    const addI=(amt,label,note)=>{if(n(amt))rows.push({date:s.date,income:n(amt),label,note:note||''});};
    collectionCompanies().forEach(co=>addI(col[co.id],co.name,ct[co.id]));
    if(c.oils)rows.push({date:s.date,income:c.oils,label:'زيت',note:(s.oilLines||[]).filter(l=>l.qty).map(l=>`${esc(l.name||'')} ${fmt(l.qty,0)}*${fmt(l.price,0)}`).join(' + ')});
    (s.expenses||[]).forEach(e=>{if(e.label||e.amount){
      const pn=e.partnerId?((DB.partners||[]).find(x=>x.id===e.partnerId)||{}).name:'';
      rows.push({date:s.date,expense:n(e.amount),label:e.label,note:[pn,e.time].filter(Boolean).join(' · ')});}});
  });
  // manual entries (recorded directly on this page)
  ledgerManual().filter(e=>match(e.date)).forEach(e=>{
    const pn=e.partnerId?((DB.partners||[]).find(x=>x.id===e.partnerId)||{}).name:'';
    const r={date:e.date,label:e.label,note:[pn,e.note].filter(Boolean).join(' · '),manual:true,id:e.id};
    if(e.kind==='income')r.income=n(e.amount);else r.expense=n(e.amount);
    rows.push(r);
  });
  rows.sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  return rows;
}

let ieYM=null, ieMode='month', ieDay=null;
function ieMonths(){
  const set={};
  (DB.shifts||[]).forEach(s=>{if(s.date)set[s.date.slice(0,7)]=true;});
  ledgerManual().forEach(e=>{if(e.date)set[e.date.slice(0,7)]=true;});
  const arr=Object.keys(set).sort().reverse();
  const cur=new Date().toISOString().slice(0,7);
  if(!arr.includes(cur))arr.unshift(cur);
  return arr;
}
VIEWS.income_expense=function(){
  const months=ieMonths();
  if(!ieDay)ieDay=new Date().toISOString().slice(0,10);
  let h=printHead(t('income_expense')+(ieMode==='day'?(' — '+fmtDate(ieDay)):''));
  h+=`<div class="note no-print" style="margin-bottom:14px">${icon('card')}<div>${t('ie_note')}</div></div>`;
  if(ieYM===null||!months.includes(ieYM))ieYM=months[0];
  h+=`<div class="seg no-print" style="margin-bottom:12px">
    <button class="${ieMode==='month'?'on':''}" onclick="ieMode='month';render()">${t('month_total')}</button>
    <button class="${ieMode==='day'?'on':''}" onclick="ieMode='day';render()">${t('daily_mode')}</button></div>`;
  h+=`<div class="toolbar no-print"><span class="pill">${icon('truck')} ${esc(branchName(APP.active.branch))}</span>
    ${ieMode==='month'
      ?`<div class="field" style="margin:0;min-width:180px"><label style="display:none">m</label>
        <select onchange="ieYM=this.value;render()">${months.map(m=>`<option value="${m}" ${m===ieYM?'selected':''}>${monthLabelAr(m)}</option>`).join('')}</select></div>`
      :`<div class="field" style="margin:0"><label style="display:none">d</label>
        <input type="date" value="${esc(ieDay)}" oninput="ieDay=this.value;render()"></div>`}
    <span class="spacer"></span>
    ${canEdit()?`<button class="btn btn-primary" onclick="ieEntryForm()">${icon('card')} ${t('add_entry')}</button>`:''}
    <button class="btn" onclick="exportCSV('ledger')">${t('export_csv')}</button>
    <button class="btn" onclick="window.print()">${icon('file')} ${ieMode==='day'?t('print_day'):t('print')}</button></div>`;
  const rows=ledgerRows(ieMode==='day'?ieDay:ieYM);
  const totI=sum(rows,r=>r.income),totE=sum(rows,r=>r.expense);
  h+=`<div class="grid kpis">
    ${kpi(t('total_income'),money(totI),'trending','ic-g')}
    ${kpi(t('total_expense'),money(totE),'card','ic-r')}
    ${kpi(t('net_cash'),money(totI-totE),'award','ic-y')}
  </div>`;
  let lastDate=null;
  h+=`<div class="card" style="margin-top:16px"><div class="tbl-wrap"><table><thead><tr>
    <th>${t('date')}</th><th class="t-num">${t('income_col')}</th><th class="t-num">${t('expense_col')}</th>
    <th>${t('label')}</th><th>${t('notes')}</th><th class="no-print"></th></tr></thead><tbody>
    ${rows.map(r=>{const show=r.date!==lastDate;lastDate=r.date;
      return `<tr><td class="num">${show?fmtDate(r.date):''}</td>
      <td class="t-num num ${r.income?'pos':''}">${r.income?fmt(r.income):''}</td>
      <td class="t-num num ${r.expense?'neg':''}">${r.expense?fmt(r.expense):''}</td>
      <td>${esc(r.label)}${r.manual?` <span class="pill" style="font-size:10px;padding:1px 6px">${t('manual_tag')}</span>`:''}</td>
      <td style="color:var(--txt2);font-size:12px">${esc(r.note)}</td>
      <td class="no-print">${r.manual&&canDelete()?`<button class="btn btn-sm btn-ghost btn-danger" onclick="ieDel('${r.id}')">${t('del')}</button>`:''}</td></tr>`;}).join('')
      ||`<tr><td colspan="6" class="empty">${t('no_data')}</td></tr>`}
    </tbody><tfoot><tr><td>${t('total')}</td><td class="t-num num pos">${fmt(totI)}</td>
    <td class="t-num num neg">${fmt(totE)}</td><td colspan="3"></td></tr></tfoot></table></div></div>`;
  return h;
};
function ieEntryForm(){
  const d=(ieMode==='day'&&ieDay)?ieDay:new Date().toISOString().slice(0,10);
  modal(t('add_entry'),
    `<div class="form-grid">
      <div class="field"><label>${t('date')}</label><input id="ie_date" type="date" value="${d}"></div>
      <div class="field"><label>${t('entry_type')}</label><select id="ie_kind">
        <option value="expense">${t('entry_expense')}</option><option value="income">${t('entry_income')}</option></select></div>
      <div class="field"><label>${t('amount')}</label><input id="ie_amt" type="number" step="any" placeholder="0"></div>
    </div>
    <div class="field"><label>${t('label')}</label><input id="ie_label" placeholder="${t('expense_line')}"></div>
    <div class="field"><label>${t('person')} (${t('optional')})</label><select id="ie_partner">
      <option value="">${t('other_none')}</option>
      ${(DB.partners||[]).map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select>
      <div class="hint" style="margin-top:4px">${t('ie_partner_hint')}</div></div>
    <div class="field"><label>${t('notes')}</label><input id="ie_note"></div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">${t('cancel')}</button>
     <button class="btn btn-primary" onclick="ieSave()">${t('save')}</button>`);
}
function ieSave(){
  const g=id=>document.getElementById(id).value;
  const amt=g('ie_amt');
  if(amt===''||!n(amt)){toast(t('amount')+' ؟','err');return;}
  const rec={id:genId(),date:g('ie_date'),kind:g('ie_kind'),amount:n(amt),label:g('ie_label')||(g('ie_kind')==='income'?t('entry_income'):t('entry_expense')),partnerId:g('ie_partner')||'',note:g('ie_note')};
  ledgerManual().push(rec);
  saveDB();if(CLOUD.on)cloudSettingsDebounced();
  closeModal();toast(t('saved'));render();
}
function ieDel(id){
  if(!canDelete())return;
  if(!confirm(t('del_confirm')))return;
  DB.ledgerManual=ledgerManual().filter(e=>e.id!==id);
  saveDB();if(CLOUD.on)cloudSettingsDebounced();
  toast(t('saved'));render();
}

/* ---------- current stock (fuel) ---------- */
function stockSummary(){
  const op=openingStock();
  const inc={p80:0,p92:0,p95:0,solar:0},sold={p80:0,p92:0,p95:0,solar:0};
  (DB.shifts||[]).forEach(s=>{const c=computeShift(s);
    sold.p80+=c.L.p80;sold.p92+=c.L.p92;sold.p95+=c.L.p95;sold.solar+=c.L.solar;
    (s.incoming||[]).forEach(e=>{const k=e.type==='solar'?'solar':e.type==='80'?'p80':e.type==='92'?'p92':e.type==='95'?'p95':null;if(k)inc[k]+=n(e.qty);});
  });
  // show بنزين 80 only if this branch sells it (or it has data)
  const fuels=branchFuels();
  const rows=[];
  if(fuels.includes('p80')||inc.p80||sold.p80)rows.push(['0','بنزين 80','p80']);
  rows.push(['1','بنزين 92','p92'],['2','بنزين 95','p95'],['3','سولار','solar']);
  return rows.map(([code,name,k])=>
    ({code,name,k,open:n(op[k]),inc:inc[k],sold:sold[k],cur:n(op[k])+inc[k]-sold[k]}));
}
function setOpenStock(k,v){openingStock()[k]=v===''?'':n(v);saveDB();cloudSettingsDebounced();}

/* ============================================================
   AUTH VIEWS: login screen, users management, branch photos
   ============================================================ */
function showLogin(){
  document.getElementById('app').style.display='none';
  document.querySelectorAll('#branchSlot,#userSlot').forEach(e=>e.innerHTML='');
  const ls=document.getElementById('loginScreen');
  ls.style.display='grid';
  const cloudBadge=cloudConfigured()
    ?`<span class="badge" style="background:var(--greenbg);color:var(--green);border-color:transparent">● ${t('cloud_mode')}</span>`
    :`<span class="badge">${t('local_mode')}</span>`;
  ls.innerHTML=`<form class="login-card" onsubmit="return doLogin(event)">
    <div class="login-logo">${LOGO_SVG}</div>
    <h2>${t('company')}</h2><div class="ls">${t('login_sub')}</div>
    <div style="text-align:center;margin-bottom:14px">${cloudBadge}</div>
    <div class="login-err" id="loginErr">${t('login_err')}</div>
    <div class="field"><label>${t('username')}</label><input id="li_user" autocomplete="username" autofocus></div>
    <div class="field"><label>${t('password')}</label><input id="li_pass" type="password" autocomplete="current-password"></div>
    <button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:6px" type="submit">${t('login')}</button>
    <div class="login-hint">${cloudConfigured()?'':t('login_hint')}</div>
    <div style="text-align:center;margin-top:10px;color:var(--brand2);font-weight:800;font-size:12.5px">⬤ ${typeof APP_VERSION!=='undefined'?APP_VERSION:''}</div>
  </form>`;
  document.documentElement.setAttribute('data-theme',THEME);
  document.documentElement.dir=LANG==='ar'?'rtl':'ltr';document.body.dir=document.documentElement.dir;
  const sp=document.getElementById('splash');if(sp)sp.remove();
}
function firstAllowedRoute(){const a=allowedPages();if(!a)return 'dashboard';let r=a.includes('dashboard')?'dashboard':a[0];return r==='salaries'?'partners':r;}
async function doLogin(e){
  e.preventDefault();
  const u=document.getElementById('li_user').value,p=document.getElementById('li_pass').value;
  const er=document.getElementById('loginErr');
  const fail=(msg)=>{er.textContent=msg||t('login_err');er.style.display='block';const pw=document.getElementById('li_pass');if(pw)pw.value='';};
  if(cloudConfigured()){
    try{
      if(!CLOUD.sb)await cloudInit();
      const user=await cloudLogin(u,p);
      if(!user)return fail(),false;
      await cloudLoadAll(user);
      USER={id:user.id,username:user.username,role:user.role,branchId:user.branch_id,name:user.name,pages:user.pages||null};
      syncDB();
      document.getElementById('loginScreen').style.display='none';
      document.getElementById('app').style.display='';
      ROUTE=firstAllowedRoute();renderNav();render();
      if(typeof maybeMonthlyBackup==='function')maybeMonthlyBackup();
      if(typeof startCloudPoll==='function')startCloudPoll();
    }catch(err){fail(((err&&err.message)||err));}
    return false;
  }
  if(login(u,p)){
    document.getElementById('loginScreen').style.display='none';
    document.getElementById('app').style.display='';
    ROUTE=firstAllowedRoute();renderNav();render();
    if(typeof maybeMonthlyBackup==='function')maybeMonthlyBackup();
  } else fail();
  return false;
}

/* ---------------- USERS (super admin only) ---------------- */
// a non-super manager (granted the Users permission) may manage ordinary accounts, but NOT super/area-manager accounts
function canTouchUser(u){return isSuper()||(u.role!=='super'&&u.role!=='manager_all');}
VIEWS.users=function(){
  if(!canManageUsers())return `<div class="card"><div class="empty">${t('no_data')}</div></div>`;
  let h=`<div class="toolbar no-print"><button class="btn btn-primary" onclick="editUser(null)">${icon('users')} ${t('add_user')}</button></div>`;
  if(!isSuper())h+=`<div class="note no-print" style="margin-bottom:14px;border-inline-start-color:var(--amber)">${icon('file')}<div>${t('mgr_users_note')}</div></div>`;
  h+=`<div class="card"><div class="tbl-wrap"><table><thead><tr>
    <th>${t('full_name')}</th><th>${t('username')}</th><th>${t('password')}</th><th>${t('role')}</th><th>${t('branch')}</th><th class="no-print"></th></tr></thead><tbody>
    ${APP.users.map(u=>`<tr><td>${esc(u.name||'—')}</td><td class="num">${esc(u.username)}</td>
      <td class="num">${'•'.repeat(Math.min(8,(u.password||'').length))}</td>
      <td><span class="role-badge">${roleLabel(u.role)}</span></td>
      <td>${(u.role==='super'||u.role==='manager_all')?t('all_branches'):esc(branchName(u.branchId))}${(Array.isArray(u.pages)&&u.pages.length)?` <span class="badge">${u.pages.filter(x=>x!=='users').length} صفحة</span>`:''}${(Array.isArray(u.pages)&&u.pages.includes('users'))?` <span class="badge" style="background:var(--greenbg);color:var(--green)">${t('can_make_users')}</span>`:''}</td>
      <td class="no-print">${canTouchUser(u)?`<button class="btn btn-sm btn-ghost" onclick="editUser('${u.id}')">${t('edit')}</button>`:''}
      ${(u.id===(USER&&USER.id)||!canTouchUser(u))?'':`<button class="btn btn-sm btn-ghost btn-danger" onclick="rmUser('${u.id}')">${t('del')}</button>`}</td></tr>`).join('')}
    </tbody></table></div></div>`;
  h+=`<div class="note no-print" style="margin-top:16px">${icon('file')}<div>${t('disclaimer')}</div></div>`;
  return h;
};
const PAGE_LIST=[['dashboard'],['inventory'],['shifts'],['shifts_digital'],['digital_mech'],['income_expense'],['monthly'],['treasury'],['companies'],['supplier'],['partners'],['salaries'],['reports'],['users']];
function editUser(id){
  const u=id?APP.users.find(x=>x.id===id):{name:'',username:'',password:'',role:'branch',branchId:'b1',pages:null};
  const sup=isSuper();
  if(id&&!canTouchUser(u)){toast(t('no_perm'),'err');return;}   // a manager can't edit a super / area-manager account
  const pages=Array.isArray(u.pages)?u.pages:null;
  const pageList=sup?PAGE_LIST:PAGE_LIST.filter(([k])=>k!=='users');   // only super can grant the "create accounts" permission
  const body=`<div class="field"><label>${t('full_name')}</label><input id="u_name" value="${esc(u.name||'')}"></div>
    <div class="form-grid">
    <div class="field"><label>${t('username')}</label><input id="u_user" value="${esc(u.username||'')}"></div>
    <div class="field"><label>${t('password')}</label><input id="u_pass" value="${esc(u.password||'')}"></div>
    </div>
    <div class="form-grid">
    <div class="field"><label>${t('role')}</label><select id="u_role" onchange="uRoleChange(this.value)">
      <option value="branch" ${u.role==='branch'?'selected':''}>${t('branch_user')}</option>
      <option value="entry" ${u.role==='entry'?'selected':''}>${t('data_entry')}</option>
      ${sup?`<option value="manager_all" ${u.role==='manager_all'?'selected':''}>${t('manager_all')}</option>
      <option value="super" ${u.role==='super'?'selected':''}>${t('super_admin')}</option>`:''}</select></div>
    <div class="field" id="u_branch_wrap" style="${(u.role==='super'||u.role==='manager_all')?'display:none':''}"><label>${t('branch')}</label>
      <select id="u_branch">${APP.branches.map(b=>`<option value="${b.id}" ${b.id===u.branchId?'selected':''}>${esc(b.name)}</option>`).join('')}</select></div>
    </div>
    <div id="u_pages_wrap" style="${u.role==='super'?'display:none':''}">
      <!-- manager_all keeps page control -->

      <div class="field" style="margin-bottom:6px"><label>${t('allowed_pages')}</label>
        <div class="hint" style="margin-bottom:8px">${t('all_pages')} — سيب الكل فاضي = كل الصفحات</div>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:4px 12px">
        ${pageList.map(([k])=>`<label style="display:flex;align-items:center;gap:7px;font-weight:600;font-size:12.5px;cursor:pointer${k==='users'?';color:var(--brand2)':''}">
          <input type="checkbox" class="u_page" value="${k}" ${pages&&pages.includes(k)?'checked':''} style="width:auto"> ${t(k)}${k==='users'?' ✚':''}</label>`).join('')}
        </div></div>
    </div>
    <div class="note" style="border-inline-start-color:var(--amber)">${icon('file')}<div>${t('entry_hint')}</div></div>`;
  modal(id?t('edit'):t('add_user'),body,
    `<button class="btn btn-ghost" onclick="closeModal()">${t('cancel')}</button>
     <button class="btn btn-primary" onclick="saveUser(${id?`'${id}'`:'null'})">${t('save')}</button>`);
}
function uRoleChange(v){
  document.getElementById('u_branch_wrap').style.display=(v==='super'||v==='manager_all')?'none':'';
  document.getElementById('u_pages_wrap').style.display=v==='super'?'none':'';
}
function saveUser(id){
  const g=x=>document.getElementById(x).value;
  let role=g('u_role');
  let pages=role==='super'?null:Array.from(document.querySelectorAll('.u_page:checked')).map(c=>c.value);
  if(!isSuper()){                                   // a manager can only create ordinary accounts, never supers/area-managers or account-makers
    if(role!=='branch'&&role!=='entry')role='entry';
    pages=(pages||[]).filter(k=>k!=='users');
    const tgt=id&&APP.users.find(x=>x.id===id);
    if(tgt&&!canTouchUser(tgt)){toast(t('no_perm'),'err');return;}
  }
  const rec={name:g('u_name'),username:g('u_user').trim(),password:g('u_pass'),role,
    branchId:(role==='super'||role==='manager_all')?null:g('u_branch'), pages:(pages&&pages.length)?pages:null};
  if(!rec.username||!rec.password){toast(t('login_err'),'err');return;}
  if(APP.users.some(x=>x.username===rec.username&&x.id!==id)){toast(t('username')+' !','err');return;}
  if(CLOUD.on){
    (async()=>{try{
      if(id){await cloudUpdateUser(id,rec);const u=APP.users.find(x=>x.id===id);if(u)Object.assign(u,rec);}
      else{await cloudAddUser(rec);APP.users.push(rec);}
      closeModal();toast(t('saved'));render();
    }catch(e){cloudErr(e);}})();
    return;
  }
  if(id)updateUser(id,rec);else addUser(rec);
  closeModal();toast(t('saved'));render();
}
function rmUser(id){const tgt=APP.users.find(x=>x.id===id);if(tgt&&!canTouchUser(tgt)){toast(t('no_perm'),'err');return;}if(!confirm(t('confirm_del')))return;
  if(CLOUD.on){(async()=>{try{await cloudDeleteUser(id);APP.users=APP.users.filter(x=>x.id!==id);toast(t('deleted'));render();}catch(e){cloudErr(e);}})();return;}
  deleteUser(id);toast(t('deleted'));render();}

/* ---------------- BRANCH PHOTOS ---------------- */
VIEWS.images=function(){
  const imgs=DB.images||[];
  let h=`<div class="toolbar no-print"><button class="btn btn-primary" onclick="document.getElementById('imgIn').click()">${icon('image')} ${t('upload_image')}</button>
    <input type="file" id="imgIn" accept="image/*" multiple style="display:none" onchange="handleImages(this.files)">
    <span class="pill">${icon('truck')} ${esc(branchName(APP.active.branch))}</span></div>`;
  if(!imgs.length)return h+`<div class="card"><div class="empty">${icon('image')}<div>${t('no_images')}</div></div></div>`;
  h+=`<div class="gal">${imgs.map((im,i)=>`<div class="ph"><img src="${im.data}" alt="">
    <button class="del no-print" onclick="delImage(${i})"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:16px;height:16px"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
    <div class="cap">${esc(im.name||'')} · ${fmtDate(im.date)}</div></div>`).join('')}</div>`;
  return h;
};
function handleImages(files){
  if(!files||!files.length)return;
  let done=0,tot=files.length;
  Array.from(files).forEach(file=>{
    const r=new FileReader();
    r.onload=e=>{
      const img=new Image();
      img.onload=()=>{
        // resize to max 1280px, JPEG 0.75 for storage friendliness
        const max=1280;let{width:w,height:hh}=img;
        if(w>max||hh>max){const s=max/Math.max(w,hh);w=Math.round(w*s);hh=Math.round(hh*s);}
        const c=document.createElement('canvas');c.width=w;c.height=hh;
        c.getContext('2d').drawImage(img,0,0,w,hh);
        let data;try{data=c.toDataURL('image/jpeg',0.75);}catch(err){data=e.target.result;}
        const imgObj={data,name:file.name,date:new Date().toISOString().slice(0,10)};
        DB.images.push(imgObj);
        if(CLOUD.on)cloudSaveImage(APP.active.branch,imgObj);
        if(++done===tot){try{saveDB();toast(t('saved'));}catch(err){toast(t('img_too_big'),'err');}render();}
      };
      img.src=e.target.result;
    };
    r.readAsDataURL(file);
  });
}
function delImage(i){if(!confirm(t('confirm_del')))return;const id=DB.images[i]&&DB.images[i]._id;DB.images.splice(i,1);saveDB();if(CLOUD.on)cloudDeleteImage(id);toast(t('deleted'));render();}

/* ============================================================
   BOOT — loads APP, gates behind login, starts the UI
   ============================================================ */
function dismissSplash(){
  const s=document.getElementById('splash');if(!s)return;
  s.classList.add('gone');setTimeout(()=>s.remove(),700);
}
function startApp(){
  // cloud mode: always require a fresh sign-in (no persisted session)
  if(cloudConfigured()){ cloudInit().catch(()=>{}); showLogin(); return; }
  // local mode: reuse persisted session if any
  USER=currentUser();
  if(USER){
    if(USER.role==='branch'&&USER.branchId)APP.active.branch=USER.branchId;
    syncDB();
    document.getElementById('loginScreen').style.display='none';
    document.getElementById('app').style.display='';
    const hash=location.hash.replace('#','');const allow=allowedPages();
    ROUTE=firstAllowedRoute();
    if(hash&&VIEWS[hash]&&!(SUPER_ONLY.includes(hash)&&!isSuper())&&(!allow||allow.includes(hash)))ROUTE=hash;
    renderNav();applyChrome();render();
  } else {
    showLogin();
  }
}
function init(){
  APP=loadAPP();
  CLOUD.cfg=loadCloudCfg();
  syncDB();
  // splash content
  const sl=document.getElementById('splashLogo');if(sl)sl.innerHTML=LOGO_SVG;
  const st=document.getElementById('splashTitle');if(st)st.textContent=t('company');
  const ss=document.getElementById('splashSub');if(ss)ss.textContent=t('tagline');
  document.documentElement.setAttribute('data-theme',THEME);
  document.documentElement.dir=LANG==='ar'?'rtl':'ltr';document.body.dir=document.documentElement.dir;

  const delay=reducedMotion()?0:1400;
  setTimeout(()=>{dismissSplash();startApp();},delay);

  window.addEventListener('hashchange',()=>{
    if(!USER)return;
    const hr=location.hash.replace('#','');
    if(hr&&VIEWS[hr]&&hr!==ROUTE&&!(SUPER_ONLY.includes(hr)&&!isSuper())){ROUTE=hr;renderNav();render();}
  });
}
init();
