import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  FolderPlus, 
  FileText, 
  Percent, 
  FileSpreadsheet, 
  Search, 
  RotateCcw, 
  Save, 
  XCircle, 
  Folder, 
  ChevronDown, 
  ChevronUp,
  AlertCircle,
  User,
  Briefcase,
  CreditCard,
  Settings,
  Layers,
  CheckCircle2
} from 'lucide-react';

// ==========================================
// TYPES & INTERFACES (TypeScript Strict)
// ==========================================

interface ContactDetails {
  contactName: string;
  designation: string;
  landlineWithExtn: string;
  mobileNo: string;
  email: string;
}

interface CrmDetails {
  name: string;
  mobileNo: string;
}

export interface ClientMasterData {
  searchClientCode: string;
  clientCode: string;
  oldClientCode: string;
  clientName: string;
  address: string;
  zone: string;
  country: string;
  state: string;
  district: string;
  branch: string;
  area: string;
  pin: string;
  phone: string;
  fax: string;
  email: string;
  web: string;
  natureOfServices: string;
  currentStatus: 'Active' | 'Terminate' | 'Skip';
  clientCategory: string;
  clientVertical: string;
  securityDepositAmount: string;
  fdrDdNoBgNoDate: string;
  maturityDate: string;
  refundDate: string;
  isCashVan: boolean;
  workOrderNo: string;
  workOrderDate: string;
  agreementNo: string;
  agreementDate: string;
  contractDate: string;
  contractExpiredDate: string;
  
  ownerInfo: ContactDetails;
  dealingOfficer: ContactDetails;
  accountsOfficer: ContactDetails;
  crm: CrmDetails;
}

interface UnitBillTerms {
  billType: string;
  billGenerateType: string;
  printFormat: string;
  bank: string;
  isBillNotCreate: boolean;
  gstApplicable: boolean;
  igstApplicable: boolean;
  unionTerritory: boolean;
  systemBilling: boolean;
  isBillingInDecimal: boolean;
  contractPeriodShown: string;
  pfCode: string;
  esicCode: string;
}

export interface UnitMasterData {
  branch: string;
  searchUnitCode: string;
  client: string;
  unitCode: string;
  oldUnitCode: string;
  unitName: string;
  printNameEnabled: boolean;
  printName: string;
  addressShippedTo: string;
  printAddressBilledTo: string;
  country: string;
  billingToState: string;
  state: string;
  billingGstin: string;
  district: string;
  billingFromState: string;
  gstin: string;
  placeOfSupply: string;
  branchField: string;
  siteAt: string;
  fieldArea: string;
  pinCode: string;
  phone: string;
  fax: string;
  email: string;
  noOfEmp: string;
  workOrderNo: string;
  workOrderDate: string;
  workStartDate: string;
  agrNo: string;
  agrDate: string;
  agrExpDate: string; 
  contactName: string;
  designation: string;
  phoneField: string;
  emailField: string;
  landlineWithExtn: string;
  opening: string;
  zone: string;
  serviceTaxNo: string;
  panCardNo: string;
  tinNo: string;
  tanNo: string;
  roc: string;
  wagesRevision: string;
  renewalLetterSendDate: string;
  controller: string;
  salaryTransferredBy: string;
  remarkMis: string;
  isUniformFree: boolean;
  clientServices: string[]; 
  enclosure: string;
  currentStatus: 'Active' | 'Terminate';
  reason: string;
  workCompletionDate: string;
  isEventUnit: boolean;
  isTenderUnit: boolean;
  executive: string;
  vendorCode: string;
  
  accountsOfficer: ContactDetails;
  operationDept: ContactDetails;
  billTerms: UnitBillTerms;
}

export interface ReportClientData {
  country: string;
  state: string;
  district: string;
  branch: string;
  fieldArea: string;
  clientCategory: string;
  clientVertical: string;
}

export interface ReportUnitData {
  country: string;
  state: string;
  district: string;
  branch: string;
  fieldArea: string;
  client: string;
  agreementDateEnabled: boolean;
  agreementDateFrom: string;
  agreementDateTo: string;
  agreementExpiryDateEnabled: boolean;
  agreementExpiryDateFrom: string;
  agreementExpiryDateTo: string;
  insertDateFrom: string;
  insertDateTo: string;
  status: string;
}

export interface BreakupRow {
  type: '#' | '%' | 'Fixed';
  value: number;
}

export interface SalaryBreakupData {
  branch: string;
  client: string;
  unit: string;
  shift: string;
  service: string;
  nos: string; 
  monthDays: number;
  servicePrintName: string;
  remark: string;
  is2625Days: boolean;
  notAService: boolean;
  
  basic: number; 
  vda: BreakupRow;
  hra: BreakupRow;
  conveyance: BreakupRow;
  washing: BreakupRow;
  uniformAllow: BreakupRow;
  canteenAllow: BreakupRow;
  specialAllow: BreakupRow;
  gunAllow: BreakupRow;
  exManAllow: BreakupRow;
  trainingAllow: BreakupRow;
  roomRent: BreakupRow;
  medicalAllow: BreakupRow;
  leaveAllow: BreakupRow;
  bonus: BreakupRow;
  gratuity: BreakupRow;
  hardshipAllow: BreakupRow;
  nh: BreakupRow;
  gzhHoliday: BreakupRow;
  otherAllowance: BreakupRow;
  incentive: BreakupRow;
  attendanceAward: BreakupRow;
  goodWorkAward: BreakupRow;

  total: number; 
  otHrsRate: number;
  otRate: number;
  weeklyOff: number;
  nightAllow: number;
  cloAllow: number; 
  cl1Allow: number; 
  cl2Allow: number; 

  lwf: boolean;
  pt: boolean;
  uniformDeduction: boolean;
  advanceDeduction: boolean;
  esiOnOt: boolean;
  esiOnWeeklyOff: boolean;
  pfOnOt: boolean;
  adminCharges: number;
  pfPct: number;
  pfAmount: number;
  esicPct: number;
  esicAmount: number;
  document: string;
}

export interface BillBreakupData {
  country: string;
  state: string;
  district: string;
  branch: string;
  client: string;
  unit: string;
  shift: string;
  service: string;
  nos: string; 
  monthDays: number;
  servicePrintName: string;
  remark: string;
  notAService: boolean;

  srNo: number;
  basic: number;
  vda: BreakupRow;
  hra: BreakupRow;
  conveyance: BreakupRow;
  washing: BreakupRow;
  uniformAllow: BreakupRow;
  canteenAllow: BreakupRow;
  specialAllow: BreakupRow;
  gunAllow: BreakupRow;
  exManAllow: BreakupRow;
  trainingAllow: BreakupRow;
  roomRent: BreakupRow;
  medicalAllow: BreakupRow;
  leaveAllow: BreakupRow;
  bonus: BreakupRow;
  gratuity: BreakupRow;
  hardshipAllow: BreakupRow;
  nh: BreakupRow;
  gzhHoliday: BreakupRow;
  otherAllowance: BreakupRow;
  incentive: BreakupRow;
  attendanceAward: BreakupRow;
  goodWorkAward: BreakupRow;
  epf: BreakupRow;
  esi: BreakupRow;
  lwf: BreakupRow;
  reliverAllow: BreakupRow;
  extra4hrs: BreakupRow;
  esiOnExtra4hrs: BreakupRow;
  serviceCharges: BreakupRow;
  
  total: number; 

  epfPct: number;
  epfBasic: number;
  epfGross: number;
  esiPct: number;
  esiBasic: number;
  esiGross: number;
  holidayPct: number;
  holidayBasic: number;
  holidayGross: number;
  bonusPct: number;
  bonusBasic: number;
  serviceChargesPct: number;
  serviceChargePerDay: number;
  relievingChargesPct: number;
  lwfVal: number;
  isHideAttendance: boolean;
  isHideRate: boolean;
  document: string;
}

// ==========================================
// INITIAL STATES
// ==========================================

const initialContact = (): ContactDetails => ({
  contactName: '',
  designation: '',
  landlineWithExtn: '',
  mobileNo: '',
  email: ''
});

const initialClientMaster = (): ClientMasterData => ({
  searchClientCode: '',
  clientCode: 'CLI' + Math.floor(1000 + Math.random() * 9000),
  oldClientCode: '',
  clientName: '',
  address: '',
  zone: '',
  country: 'India',
  state: '',
  district: '',
  branch: '',
  area: '',
  pin: '',
  phone: '',
  fax: '',
  email: '',
  web: '',
  natureOfServices: '',
  currentStatus: 'Active',
  clientCategory: '',
  clientVertical: '',
  securityDepositAmount: '',
  fdrDdNoBgNoDate: '',
  maturityDate: '',
  refundDate: '',
  isCashVan: false,
  workOrderNo: '',
  workOrderDate: '',
  agreementNo: '',
  agreementDate: '',
  contractDate: '',
  contractExpiredDate: '',
  ownerInfo: initialContact(),
  dealingOfficer: initialContact(),
  accountsOfficer: initialContact(),
  crm: { name: '', mobileNo: '' }
});

const initialUnitMaster = (): UnitMasterData => ({
  branch: '',
  searchUnitCode: '',
  client: '',
  unitCode: 'UNT' + Math.floor(1000 + Math.random() * 9000),
  oldUnitCode: '',
  unitName: '',
  printNameEnabled: false,
  printName: '',
  addressShippedTo: '',
  printAddressBilledTo: '',
  country: 'India',
  billingToState: '',
  state: '',
  billingGstin: '',
  district: '',
  billingFromState: '',
  gstin: '',
  placeOfSupply: '',
  branchField: '',
  siteAt: '',
  fieldArea: '',
  pinCode: '',
  phone: '',
  fax: '',
  email: '',
  noOfEmp: '',
  workOrderNo: '',
  workOrderDate: '',
  workStartDate: new Date().toISOString().split('T')[0],
  agrNo: '',
  agrDate: '',
  agrExpDate: '', 
  contactName: '',
  designation: '',
  phoneField: '',
  emailField: '',
  landlineWithExtn: '',
  opening: '',
  zone: '',
  serviceTaxNo: '',
  panCardNo: '',
  tinNo: '',
  tanNo: '',
  roc: '',
  wagesRevision: '',
  renewalLetterSendDate: '',
  controller: '',
  salaryTransferredBy: '',
  remarkMis: '',
  isUniformFree: false,
  clientServices: [],
  enclosure: '',
  currentStatus: 'Active',
  reason: '',
  workCompletionDate: '',
  isEventUnit: false,
  isTenderUnit: false,
  executive: '',
  vendorCode: '',
  accountsOfficer: initialContact(),
  operationDept: initialContact(),
  billTerms: {
    billType: 'Muster',
    billGenerateType: 'Invoice',
    printFormat: 'Std',
    bank: '',
    isBillNotCreate: false,
    gstApplicable: false,
    igstApplicable: false,
    unionTerritory: false,
    systemBilling: false,
    isBillingInDecimal: false,
    contractPeriodShown: '',
    pfCode: '',
    esicCode: ''
  }
});

const initialReportClient = (): ReportClientData => ({
  country: '',
  state: '',
  district: '',
  branch: '',
  fieldArea: '',
  clientCategory: '',
  clientVertical: ''
});

const initialReportUnit = (): ReportUnitData => ({
  country: '',
  state: '',
  district: '',
  branch: '',
  fieldArea: '',
  client: '',
  agreementDateEnabled: false,
  agreementDateFrom: '',
  agreementDateTo: '',
  agreementExpiryDateEnabled: false,
  agreementExpiryDateFrom: '',
  agreementExpiryDateTo: '',
  insertDateFrom: '',
  insertDateTo: '',
  status: 'Unhide'
});

const initialBreakupRow = (val = 0): BreakupRow => ({
  type: '#',
  value: val
});

const initialSalaryBreakup = (): SalaryBreakupData => ({
  branch: '',
  client: '',
  unit: '',
  shift: '',
  service: '',
  nos: '',
  monthDays: 0,
  servicePrintName: '',
  remark: '',
  is2625Days: false,
  notAService: false,
  
  basic: 0,
  vda: initialBreakupRow(),
  hra: initialBreakupRow(),
  conveyance: initialBreakupRow(),
  washing: initialBreakupRow(),
  uniformAllow: initialBreakupRow(),
  canteenAllow: initialBreakupRow(),
  specialAllow: initialBreakupRow(),
  gunAllow: initialBreakupRow(),
  exManAllow: initialBreakupRow(),
  trainingAllow: initialBreakupRow(),
  roomRent: initialBreakupRow(),
  medicalAllow: initialBreakupRow(),
  leaveAllow: initialBreakupRow(),
  bonus: initialBreakupRow(),
  gratuity: initialBreakupRow(),
  hardshipAllow: initialBreakupRow(),
  nh: initialBreakupRow(),
  gzhHoliday: initialBreakupRow(),
  otherAllowance: initialBreakupRow(),
  incentive: initialBreakupRow(),
  attendanceAward: initialBreakupRow(),
  goodWorkAward: initialBreakupRow(),

  total: 0,
  otHrsRate: 0,
  otRate: 0,
  weeklyOff: 0,
  nightAllow: 0,
  cloAllow: 0,
  cl1Allow: 0,
  cl2Allow: 0,

  lwf: false,
  pt: false,
  uniformDeduction: false,
  advanceDeduction: false,
  esiOnOt: false,
  esiOnWeeklyOff: false,
  pfOnOt: false,
  adminCharges: 0,
  pfPct: 12,
  pfAmount: 0,
  esicPct: 0.75,
  esicAmount: 0,
  document: ''
});

const initialBillBreakup = (): BillBreakupData => ({
  country: '',
  state: '',
  district: '',
  branch: '',
  client: '',
  unit: '',
  shift: '',
  service: '',
  nos: '',
  monthDays: 0,
  servicePrintName: '',
  remark: '',
  notAService: false,

  srNo: 1,
  basic: 0,
  vda: initialBreakupRow(),
  hra: initialBreakupRow(),
  conveyance: initialBreakupRow(),
  washing: initialBreakupRow(),
  uniformAllow: initialBreakupRow(),
  canteenAllow: initialBreakupRow(),
  specialAllow: initialBreakupRow(),
  gunAllow: initialBreakupRow(),
  exManAllow: initialBreakupRow(),
  trainingAllow: initialBreakupRow(),
  roomRent: initialBreakupRow(),
  medicalAllow: initialBreakupRow(),
  leaveAllow: initialBreakupRow(),
  bonus: initialBreakupRow(),
  gratuity: initialBreakupRow(),
  hardshipAllow: initialBreakupRow(),
  nh: initialBreakupRow(),
  gzhHoliday: initialBreakupRow(),
  otherAllowance: initialBreakupRow(),
  incentive: initialBreakupRow(),
  attendanceAward: initialBreakupRow(),
  goodWorkAward: initialBreakupRow(),
  epf: initialBreakupRow(),
  esi: initialBreakupRow(),
  lwf: initialBreakupRow(),
  reliverAllow: initialBreakupRow(),
  extra4hrs: initialBreakupRow(),
  esiOnExtra4hrs: initialBreakupRow(),
  serviceCharges: initialBreakupRow(),

  total: 0,

  epfPct: 12,
  epfBasic: 0,
  epfGross: 0,
  esiPct: 3.25,
  esiBasic: 0,
  esiGross: 0,
  holidayPct: 5,
  holidayBasic: 0,
  holidayGross: 0,
  bonusPct: 8.33,
  bonusBasic: 0,
  serviceChargesPct: 0,
  serviceChargePerDay: 0,
  relievingChargesPct: 0,
  lwfVal: 0,
  isHideAttendance: false,
  isHideRate: false,
  document: ''
});

// ==========================================
// MOCK DATA SEEDING
// ==========================================

const mockClients: ClientMasterData[] = [
  {
    ...initialClientMaster(),
    clientCode: 'CLI1001',
    clientName: 'Acme Security & Operations Ltd',
    oldClientCode: 'OLDC001',
    address: '101, Business Park, Phase-1, Sector 62',
    zone: 'North',
    state: 'Uttar Pradesh',
    district: 'Gautam Buddha Nagar',
    branch: 'Noida Branch',
    area: 'Industrial Area',
    pin: '201301',
    phone: '0120-4567890',
    email: 'contact@acmesecurity.com',
    web: 'www.acmesecurity.com',
    natureOfServices: 'Security Services',
    clientCategory: 'Corporate',
    clientVertical: 'Commercial Real Estate',
    securityDepositAmount: '500000',
    fdrDdNoBgNoDate: 'BG/2026/9876 dated 10-May-2026',
    maturityDate: '2028-05-10',
    refundDate: '2028-06-10',
    isCashVan: true,
    workOrderNo: 'WO-8871',
    workOrderDate: '2026-04-15',
    agreementNo: 'AGR-4001',
    agreementDate: '2026-04-20',
    contractDate: '2026-05-01',
    contractExpiredDate: '2027-04-30',
    ownerInfo: {
      contactName: 'Ramesh Sharma',
      designation: 'Managing Director',
      landlineWithExtn: '0120-4567891 ext 102',
      mobileNo: '9876543210',
      email: 'md@acmesecurity.com'
    },
    crm: {
      name: 'Vikas Patel',
      mobileNo: '9988776655'
    }
  },
  {
    ...initialClientMaster(),
    clientCode: 'CLI1002',
    clientName: 'Global Facility Management Corp',
    oldClientCode: 'OLDC002',
    address: 'Suite 405, Tech Hub, Gachibowli',
    zone: 'South',
    state: 'Telangana',
    district: 'Hyderabad',
    branch: 'Hyderabad East',
    area: 'IT Corridor',
    pin: '500032',
    phone: '040-9988776',
    email: 'info@globalfacility.com',
    web: 'www.globalfacility.com',
    natureOfServices: 'Housekeeping & Guarding',
    clientCategory: 'IT/MNC',
    clientVertical: 'Information Technology',
    securityDepositAmount: '1200000',
    fdrDdNoBgNoDate: 'FDR/441235 dated 01-Jan-2026',
    maturityDate: '2029-01-01',
    refundDate: '2029-02-01',
    isCashVan: false,
    workOrderNo: 'WO-3312',
    workOrderDate: '2025-12-10',
    agreementNo: 'AGR-7789',
    agreementDate: '2025-12-15',
    contractDate: '2026-01-01',
    contractExpiredDate: '2028-12-31',
    ownerInfo: {
      contactName: 'Anitha Rao',
      designation: 'CEO',
      landlineWithExtn: '040-9988770 ext 11',
      mobileNo: '8877665544',
      email: 'ceo@globalfacility.com'
    },
    crm: {
      name: 'Sandhya Rani',
      mobileNo: '7766554433'
    }
  }
];

const mockUnits: UnitMasterData[] = [
  {
    ...initialUnitMaster(),
    unitCode: 'UNT5001',
    client: 'Acme Security & Operations Ltd',
    oldUnitCode: 'OLDU001',
    unitName: 'Acme Warehouse Noida',
    printNameEnabled: true,
    printName: 'Acme Security & Operations Ltd (Billed)',
    addressShippedTo: 'Plot No. 12, Phase-2, Noida Sector 80',
    printAddressBilledTo: '101, Business Park, Phase-1, Noida Sector 62',
    country: 'India',
    billingToState: 'Uttar Pradesh',
    state: 'Uttar Pradesh',
    billingGstin: '09AAACA1234F1Z1',
    district: 'Gautam Buddha Nagar',
    billingFromState: 'Delhi',
    gstin: '07AAACA1234F1Z0',
    placeOfSupply: 'Uttar Pradesh',
    branch: 'Noida Branch',
    siteAt: 'Noida Sec 80',
    fieldArea: 'Noida Phase-2',
    pinCode: '201305',
    noOfEmp: '45',
    workOrderNo: 'WO-8871',
    workOrderDate: '2026-04-15',
    workStartDate: '2026-05-01',
    agrNo: 'AGR-4001',
    agrDate: '2026-04-20',
    agrExpDate: '2027-04-30',
    contactName: 'Rajesh Kumar',
    designation: 'Warehouse Manager',
    phoneField: '9988112233',
    emailField: 'noidawh@acmesecurity.com',
    landlineWithExtn: '0120-112233',
    opening: '15000',
    zone: 'North',
    serviceTaxNo: 'ST/123/ACME',
    panCardNo: 'AAACA1234F',
    tinNo: 'TIN-098765',
    tanNo: 'TAN-NODA123',
    roc: 'ROC-Delhi',
    wagesRevision: 'Annual 5%',
    renewalLetterSendDate: '2027-03-01',
    controller: 'Sanjay Dutt',
    salaryTransferredBy: 'Bank Transfer (HDFC)',
    remarkMis: 'Uniform must be supplied by client. Billing terms strictly 30 days.',
    isUniformFree: false,
    clientServices: ['Security Services', 'Housekeeping Service'],
    enclosure: 'Work Order Copy, GST Reg Copy, PAN Copy',
    currentStatus: 'Active',
    reason: '',
    workCompletionDate: '',
    isEventUnit: false,
    isTenderUnit: false,
    executive: 'Prakash Sharma',
    vendorCode: 'V-ACME-80',
    accountsOfficer: {
      contactName: 'Amit Verma',
      designation: 'Accounts Executive',
      landlineWithExtn: '0120-4567890 ext 4',
      mobileNo: '9554433221',
      email: 'noida.accounts@acmesecurity.com'
    },
    operationDept: {
      contactName: 'Suraj Singh',
      designation: 'Operations Lead',
      landlineWithExtn: '0120-4567890 ext 5',
      mobileNo: '9443322110',
      email: 'noida.ops@acmesecurity.com'
    },
    billTerms: {
      billType: 'Muster',
      billGenerateType: 'Invoice',
      printFormat: 'Std',
      bank: 'HDFC Bank - Noida Sec 62',
      isBillNotCreate: false,
      gstApplicable: true,
      igstApplicable: false,
      unionTerritory: false,
      systemBilling: true,
      isBillingInDecimal: false,
      contractPeriodShown: '01-May-2026 to 30-Apr-2027',
      pfCode: 'UP/NOL/12345/PF',
      esicCode: '20-00-12345-001-1001'
    }
  }
];

// ==========================================
// CLIENT MASTER ERP COMPONENT
// ==========================================

export function ClientMasterERP() {
  // Navigation active section
  const [activeSection, setActiveSection] = useState('client-master');
  const [masterExpanded, setMasterExpanded] = useState(true);
  const [clientExpanded, setClientExpanded] = useState(true);
  
  // Section States
  const [clientMaster, setClientMaster] = useState<ClientMasterData>(initialClientMaster());
  const [unitMaster, setUnitMaster] = useState<UnitMasterData>(initialUnitMaster());
  const [reportClient, setReportClient] = useState<ReportClientData>(initialReportClient());
  const [reportUnit, setReportUnit] = useState<ReportUnitData>(initialReportUnit());
  const [salaryBreakup, setSalaryBreakup] = useState<SalaryBreakupData>(initialSalaryBreakup());
  const [billBreakup, setBillBreakup] = useState<BillBreakupData>(initialBillBreakup());

  // Report Display States
  const [clientReportResults, setClientReportResults] = useState<ClientMasterData[]>([]);
  const [unitReportResults, setUnitReportResults] = useState<UnitMasterData[]>([]);
  const [hasSearchedClient, setHasSearchedClient] = useState(false);
  const [hasSearchedUnit, setHasSearchedUnit] = useState(false);

  // Status Notification Banner
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  // Initialize and Seed LocalStorage
  useEffect(() => {
    const existingClients = localStorage.getItem('erp_clients');
    if (!existingClients) {
      localStorage.setItem('erp_clients', JSON.stringify(mockClients));
    }
    const existingUnits = localStorage.getItem('erp_units');
    if (!existingUnits) {
      localStorage.setItem('erp_units', JSON.stringify(mockUnits));
    }

    // Load saved form states
    const savedClientMaster = localStorage.getItem('form_client_master');
    if (savedClientMaster) setClientMaster(JSON.parse(savedClientMaster));

    const savedUnitMaster = localStorage.getItem('form_unit_master');
    if (savedUnitMaster) setUnitMaster(JSON.parse(savedUnitMaster));

    const savedSalaryBreakup = localStorage.getItem('form_salary_breakup');
    if (savedSalaryBreakup) setSalaryBreakup(JSON.parse(savedSalaryBreakup));

    const savedBillBreakup = localStorage.getItem('form_bill_breakup');
    if (savedBillBreakup) setBillBreakup(JSON.parse(savedBillBreakup));
  }, []);

  // Show Toast Auto-dismiss
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Observer for active scrollSpy highlighting
  useEffect(() => {
    const sections = [
      'client-master',
      'unit-master',
      'report-client',
      'report-unit',
      'salary-breakup',
      'bill-breakup'
    ];

    const observerOptions = {
      root: null,
      rootMargin: '-10% 0px -70% 0px', 
      threshold: 0.05
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach(id => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  // Smooth scroll handler
  const handleNavClick = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  // Toast Helper
  const showNotification = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
  };

  // ==========================================
  // COMPUTE & FORMULAS (Salary & Bill Breakups)
  // ==========================================

  const computeRowVal = (row: BreakupRow, basic: number): number => {
    if (row.type === '%') {
      return Number(((row.value * basic) / 100).toFixed(2));
    }
    return Number(row.value) || 0;
  };

  // Live calculation for Salary Breakup
  useEffect(() => {
    const basic = Number(salaryBreakup.basic) || 0;
    const vda = computeRowVal(salaryBreakup.vda, basic);
    const hra = computeRowVal(salaryBreakup.hra, basic);
    const conv = computeRowVal(salaryBreakup.conveyance, basic);
    const wash = computeRowVal(salaryBreakup.washing, basic);
    const uni = computeRowVal(salaryBreakup.uniformAllow, basic);
    const cant = computeRowVal(salaryBreakup.canteenAllow, basic);
    const spec = computeRowVal(salaryBreakup.specialAllow, basic);
    const gun = computeRowVal(salaryBreakup.gunAllow, basic);
    const exMan = computeRowVal(salaryBreakup.exManAllow, basic);
    const train = computeRowVal(salaryBreakup.trainingAllow, basic);
    const room = computeRowVal(salaryBreakup.roomRent, basic);
    const med = computeRowVal(salaryBreakup.medicalAllow, basic);
    const leave = computeRowVal(salaryBreakup.leaveAllow, basic);
    const bon = computeRowVal(salaryBreakup.bonus, basic);
    const grat = computeRowVal(salaryBreakup.gratuity, basic);
    const hard = computeRowVal(salaryBreakup.hardshipAllow, basic);
    const nh = computeRowVal(salaryBreakup.nh, basic);
    const gzh = computeRowVal(salaryBreakup.gzhHoliday, basic);
    const other = computeRowVal(salaryBreakup.otherAllowance, basic);
    const inc = computeRowVal(salaryBreakup.incentive, basic);
    const att = computeRowVal(salaryBreakup.attendanceAward, basic);
    const good = computeRowVal(salaryBreakup.goodWorkAward, basic);

    const totalSum = basic + vda + hra + conv + wash + uni + cant + spec + gun + exMan + train + room + med + leave + bon + grat + hard + nh + gzh + other + inc + att + good;
    const computedTotal = Number(totalSum.toFixed(2));

    const pfBase = basic + vda;
    const pfAmt = Number(((pfBase * salaryBreakup.pfPct) / 100).toFixed(2));
    const esicAmt = Number(((computedTotal * salaryBreakup.esicPct) / 100).toFixed(2));

    if (salaryBreakup.total !== computedTotal || salaryBreakup.pfAmount !== pfAmt || salaryBreakup.esicAmount !== esicAmt) {
      setSalaryBreakup(prev => ({
        ...prev,
        total: computedTotal,
        pfAmount: pfAmt,
        esicAmount: esicAmt
      }));
    }
  }, [
    salaryBreakup.basic,
    salaryBreakup.vda,
    salaryBreakup.hra,
    salaryBreakup.conveyance,
    salaryBreakup.washing,
    salaryBreakup.uniformAllow,
    salaryBreakup.canteenAllow,
    salaryBreakup.specialAllow,
    salaryBreakup.gunAllow,
    salaryBreakup.exManAllow,
    salaryBreakup.trainingAllow,
    salaryBreakup.roomRent,
    salaryBreakup.medicalAllow,
    salaryBreakup.leaveAllow,
    salaryBreakup.bonus,
    salaryBreakup.gratuity,
    salaryBreakup.hardshipAllow,
    salaryBreakup.nh,
    salaryBreakup.gzhHoliday,
    salaryBreakup.otherAllowance,
    salaryBreakup.incentive,
    salaryBreakup.attendanceAward,
    salaryBreakup.goodWorkAward,
    salaryBreakup.pfPct,
    salaryBreakup.esicPct
  ]);

  // Live calculation for Bill Breakup
  useEffect(() => {
    const basic = Number(billBreakup.basic) || 0;
    const vda = computeRowVal(billBreakup.vda, basic);
    const hra = computeRowVal(billBreakup.hra, basic);
    const conv = computeRowVal(billBreakup.conveyance, basic);
    const wash = computeRowVal(billBreakup.washing, basic);
    const uni = computeRowVal(billBreakup.uniformAllow, basic);
    const cant = computeRowVal(billBreakup.canteenAllow, basic);
    const spec = computeRowVal(billBreakup.specialAllow, basic);
    const gun = computeRowVal(billBreakup.gunAllow, basic);
    const exMan = computeRowVal(billBreakup.exManAllow, basic);
    const train = computeRowVal(billBreakup.trainingAllow, basic);
    const room = computeRowVal(billBreakup.roomRent, basic);
    const med = computeRowVal(billBreakup.medicalAllow, basic);
    const leave = computeRowVal(billBreakup.leaveAllow, basic);
    const bon = computeRowVal(billBreakup.bonus, basic);
    const grat = computeRowVal(billBreakup.gratuity, basic);
    const hard = computeRowVal(billBreakup.hardshipAllow, basic);
    const nh = computeRowVal(billBreakup.nh, basic);
    const gzh = computeRowVal(billBreakup.gzhHoliday, basic);
    const other = computeRowVal(billBreakup.otherAllowance, basic);
    const inc = computeRowVal(billBreakup.incentive, basic);
    const att = computeRowVal(billBreakup.attendanceAward, basic);
    const good = computeRowVal(billBreakup.goodWorkAward, basic);
    const epfVal = computeRowVal(billBreakup.epf, basic);
    const esiVal = computeRowVal(billBreakup.esi, basic);
    const lwfVal = computeRowVal(billBreakup.lwf, basic);
    const reliver = computeRowVal(billBreakup.reliverAllow, basic);
    const extra4 = computeRowVal(billBreakup.extra4hrs, basic);
    const esiExt4 = computeRowVal(billBreakup.esiOnExtra4hrs, basic);
    const servChg = computeRowVal(billBreakup.serviceCharges, basic);

    const totalSum = basic + vda + hra + conv + wash + uni + cant + spec + gun + exMan + train + room + med + leave + bon + grat + hard + nh + gzh + other + inc + att + good + epfVal + esiVal + lwfVal + reliver + extra4 + esiExt4 + servChg;
    const computedTotal = Number(totalSum.toFixed(2));

    const epfBase = basic + vda;
    const epfBasicAmt = Number(((epfBase * billBreakup.epfPct) / 100).toFixed(2));
    const epfGrossAmt = Number(((computedTotal * billBreakup.epfPct) / 100).toFixed(2));

    const esiBase = basic + vda;
    const esiBasicAmt = Number(((esiBase * billBreakup.esiPct) / 100).toFixed(2));
    const esiGrossAmt = Number(((computedTotal * billBreakup.esiPct) / 100).toFixed(2));

    const holidayBasicAmt = Number(((basic * billBreakup.holidayPct) / 100).toFixed(2));
    const holidayGrossAmt = Number(((computedTotal * billBreakup.holidayPct) / 100).toFixed(2));

    const bonusBasicAmt = Number(((basic * billBreakup.bonusPct) / 100).toFixed(2));

    if (
      billBreakup.total !== computedTotal ||
      billBreakup.epfBasic !== epfBasicAmt ||
      billBreakup.epfGross !== epfGrossAmt ||
      billBreakup.esiBasic !== esiBasicAmt ||
      billBreakup.esiGross !== esiGrossAmt ||
      billBreakup.holidayBasic !== holidayBasicAmt ||
      billBreakup.holidayGross !== holidayGrossAmt ||
      billBreakup.bonusBasic !== bonusBasicAmt
    ) {
      setBillBreakup(prev => ({
        ...prev,
        total: computedTotal,
        epfBasic: epfBasicAmt,
        epfGross: epfGrossAmt,
        esiBasic: esiBasicAmt,
        esiGross: esiGrossAmt,
        holidayBasic: holidayBasicAmt,
        holidayGross: holidayGrossAmt,
        bonusBasic: bonusBasicAmt
      }));
    }
  }, [
    billBreakup.basic,
    billBreakup.vda,
    billBreakup.hra,
    billBreakup.conveyance,
    billBreakup.washing,
    billBreakup.uniformAllow,
    billBreakup.canteenAllow,
    billBreakup.specialAllow,
    billBreakup.gunAllow,
    billBreakup.exManAllow,
    billBreakup.trainingAllow,
    billBreakup.roomRent,
    billBreakup.medicalAllow,
    billBreakup.leaveAllow,
    billBreakup.bonus,
    billBreakup.gratuity,
    billBreakup.hardshipAllow,
    billBreakup.nh,
    billBreakup.gzhHoliday,
    billBreakup.otherAllowance,
    billBreakup.incentive,
    billBreakup.attendanceAward,
    billBreakup.goodWorkAward,
    billBreakup.epf,
    billBreakup.esi,
    billBreakup.lwf,
    billBreakup.reliverAllow,
    billBreakup.extra4hrs,
    billBreakup.esiOnExtra4hrs,
    billBreakup.serviceCharges,
    billBreakup.epfPct,
    billBreakup.esiPct,
    billBreakup.holidayPct,
    billBreakup.bonusPct
  ]);

  // ==========================================
  // ACTION HANDLERS
  // ==========================================

  const handleSaveClientMaster = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientMaster.clientName) {
      showNotification('Client Name is required!', 'error');
      return;
    }
    localStorage.setItem('form_client_master', JSON.stringify(clientMaster));

    const list = JSON.parse(localStorage.getItem('erp_clients') || '[]');
    const index = list.findIndex((c: any) => c.clientCode === clientMaster.clientCode);
    if (index > -1) {
      list[index] = clientMaster;
    } else {
      list.push(clientMaster);
    }
    localStorage.setItem('erp_clients', JSON.stringify(list));
    showNotification(`Client Master (${clientMaster.clientCode}) saved successfully!`);
  };

  const handleSaveUnitMaster = (e: React.FormEvent) => {
    e.preventDefault();
    if (!unitMaster.agrExpDate) {
      showNotification('Agreement Expiry Date is a required field!', 'error');
      return;
    }
    localStorage.setItem('form_unit_master', JSON.stringify(unitMaster));

    const list = JSON.parse(localStorage.getItem('erp_units') || '[]');
    const index = list.findIndex((u: any) => u.unitCode === unitMaster.unitCode);
    if (index > -1) {
      list[index] = unitMaster;
    } else {
      list.push(unitMaster);
    }
    localStorage.setItem('erp_units', JSON.stringify(list));
    showNotification(`Unit Master (${unitMaster.unitCode}) saved successfully!`);
  };

  const handleSaveSalaryBreakup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!salaryBreakup.nos) {
      showNotification('Nos is required in Salary Breakup!', 'error');
      return;
    }
    localStorage.setItem('form_salary_breakup', JSON.stringify(salaryBreakup));
    showNotification('Salary Breakup data saved successfully!');
  };

  const handleSaveBillBreakup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!billBreakup.nos) {
      showNotification('Nos is required in Bill Breakup!', 'error');
      return;
    }
    localStorage.setItem('form_bill_breakup', JSON.stringify(billBreakup));
    showNotification('Bill Breakup data saved successfully!');
  };

  const handleReset = (section: string) => {
    if (section === 'client') {
      setClientMaster(initialClientMaster());
      localStorage.removeItem('form_client_master');
      showNotification('Client Master form reset.', 'info');
    } else if (section === 'unit') {
      setUnitMaster(initialUnitMaster());
      localStorage.removeItem('form_unit_master');
      showNotification('Unit Master form reset.', 'info');
    } else if (section === 'salary') {
      setSalaryBreakup(initialSalaryBreakup());
      localStorage.removeItem('form_salary_breakup');
      showNotification('Salary Breakup form reset.', 'info');
    } else if (section === 'bill') {
      setBillBreakup(initialBillBreakup());
      localStorage.removeItem('form_bill_breakup');
      showNotification('Bill Breakup form reset.', 'info');
    } else if (section === 'report-client') {
      setReportClient(initialReportClient());
      setClientReportResults([]);
      setHasSearchedClient(false);
      showNotification('Report filters reset.', 'info');
    } else if (section === 'report-unit') {
      setReportUnit(initialReportUnit());
      setUnitReportResults([]);
      setHasSearchedUnit(false);
      showNotification('Report filters reset.', 'info');
    }
  };

  const handleClose = (sectionTitle: string) => {
    alert(`Closing Section: ${sectionTitle}. Action simulates returning to ERP dashboard.`);
  };

  const handleSearchClient = () => {
    const code = clientMaster.searchClientCode.trim();
    if (!code) {
      showNotification('Please enter a Client Code to search!', 'info');
      return;
    }
    const list = JSON.parse(localStorage.getItem('erp_clients') || '[]');
    const client = list.find((c: any) => c.clientCode.toLowerCase() === code.toLowerCase());
    if (client) {
      setClientMaster(client);
      showNotification(`Client ${code} loaded!`);
    } else {
      showNotification(`No client found with code "${code}". Hint: Try "CLI1001" or "CLI1002"`, 'error');
    }
  };

  const handleSearchUnit = () => {
    const code = unitMaster.searchUnitCode.trim();
    if (!code) {
      showNotification('Please enter a Unit Code to search!', 'info');
      return;
    }
    const list = JSON.parse(localStorage.getItem('erp_units') || '[]');
    const unit = list.find((u: any) => u.unitCode.toLowerCase() === code.toLowerCase());
    if (unit) {
      setUnitMaster(unit);
      showNotification(`Unit ${code} loaded!`);
    } else {
      showNotification(`No unit found with code "${code}". Hint: Try "UNT5001"`, 'error');
    }
  };

  const handleRunClientReport = (e: React.FormEvent) => {
    e.preventDefault();
    const list = JSON.parse(localStorage.getItem('erp_clients') || '[]');
    const filtered = list.filter((c: ClientMasterData) => {
      if (reportClient.country && !c.country.toLowerCase().includes(reportClient.country.toLowerCase())) return false;
      if (reportClient.state && !c.state.toLowerCase().includes(reportClient.state.toLowerCase())) return false;
      if (reportClient.district && !c.district.toLowerCase().includes(reportClient.district.toLowerCase())) return false;
      if (reportClient.branch && !c.branch.toLowerCase().includes(reportClient.branch.toLowerCase())) return false;
      if (reportClient.fieldArea && !c.area.toLowerCase().includes(reportClient.fieldArea.toLowerCase())) return false;
      if (reportClient.clientCategory && !c.clientCategory.toLowerCase().includes(reportClient.clientCategory.toLowerCase())) return false;
      if (reportClient.clientVertical && !c.clientVertical.toLowerCase().includes(reportClient.clientVertical.toLowerCase())) return false;
      return true;
    });
    setClientReportResults(filtered);
    setHasSearchedClient(true);
    showNotification(`Found ${filtered.length} clients.`);
  };

  const handleRunUnitReport = (e: React.FormEvent) => {
    e.preventDefault();
    const list = JSON.parse(localStorage.getItem('erp_units') || '[]');
    const filtered = list.filter((u: UnitMasterData) => {
      if (reportUnit.country && !u.country.toLowerCase().includes(reportUnit.country.toLowerCase())) return false;
      if (reportUnit.state && !u.state.toLowerCase().includes(reportUnit.state.toLowerCase())) return false;
      if (reportUnit.district && !u.district.toLowerCase().includes(reportUnit.district.toLowerCase())) return false;
      if (reportUnit.branch && !u.branch.toLowerCase().includes(reportUnit.branch.toLowerCase())) return false;
      if (reportUnit.fieldArea && !u.fieldArea.toLowerCase().includes(reportUnit.fieldArea.toLowerCase())) return false;
      if (reportUnit.client && !u.client.toLowerCase().includes(reportUnit.client.toLowerCase())) return false;
      
      if (reportUnit.agreementDateEnabled) {
        if (reportUnit.agreementDateFrom && u.agrDate < reportUnit.agreementDateFrom) return false;
        if (reportUnit.agreementDateTo && u.agrDate > reportUnit.agreementDateTo) return false;
      }
      if (reportUnit.agreementExpiryDateEnabled) {
        if (reportUnit.agreementExpiryDateFrom && u.agrExpDate < reportUnit.agreementExpiryDateFrom) return false;
        if (reportUnit.agreementExpiryDateTo && u.agrExpDate > reportUnit.agreementExpiryDateTo) return false;
      }
      if (reportUnit.status && reportUnit.status !== 'Unhide') {
        if (u.currentStatus.toLowerCase() !== reportUnit.status.toLowerCase()) return false;
      }
      return true;
    });
    setUnitReportResults(filtered);
    setHasSearchedUnit(true);
    showNotification(`Found ${filtered.length} units.`);
  };

  const handleContactChange = (
    section: 'ownerInfo' | 'dealingOfficer' | 'accountsOfficer' | 'operationDept',
    field: keyof ContactDetails,
    val: string,
    isUnit = false
  ) => {
    if (isUnit) {
      setUnitMaster(prev => ({
        ...prev,
        [section]: {
          ...prev[section as 'accountsOfficer' | 'operationDept'],
          [field]: val
        }
      }));
    } else {
      setClientMaster(prev => ({
        ...prev,
        [section]: {
          ...prev[section as 'ownerInfo' | 'dealingOfficer' | 'accountsOfficer'],
          [field]: val
        }
      }));
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-slate-50/50 text-slate-800 font-sans">
      {/* Toast Alert Banner */}
      {toast && (
        <div 
          className={`fixed top-6 right-6 text-white py-3.5 px-5 rounded-2xl shadow-xl shadow-slate-900/10 z-50 flex items-center gap-3 font-semibold text-xs border backdrop-blur-md animate-toast ${
            toast.type === 'success' 
              ? 'bg-emerald-600/90 border-emerald-500/30 text-emerald-50 shadow-emerald-500/10' 
              : toast.type === 'error' 
                ? 'bg-rose-600/90 border-rose-500/30 text-rose-50 shadow-rose-500/10' 
                : 'bg-blue-600/90 border-blue-500/30 text-blue-50 shadow-blue-500/10'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 size={16} className="text-emerald-300 animate-pulse" />
          ) : toast.type === 'error' ? (
            <AlertCircle size={16} className="text-rose-300 animate-pulse" />
          ) : (
            <AlertCircle size={16} className="text-blue-300 animate-pulse" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* ==========================================
          LEFT SIDEBAR (Dark Premium Aesthetic)
          ========================================== */}
      <aside className="w-64 bg-slate-950 text-slate-300 h-screen fixed top-0 left-0 flex flex-col z-20 shadow-2xl border-r border-slate-900/40">
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-900/80">
          <div className="bg-gradient-to-tr from-blue-500 to-indigo-600 p-2 rounded-xl text-white shadow-md shadow-blue-500/20">
            <Building2 size={20} className="animate-pulse" />
          </div>
          <span className="font-display font-extrabold text-base text-white tracking-wider bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">FSL CRM ERP</span>
        </div>

        <div className="flex-1 overflow-y-auto py-5 px-3 space-y-6">
          <div>
            <div 
              className="flex items-center justify-between px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest cursor-pointer hover:text-slate-300 transition-colors"
              onClick={() => setMasterExpanded(!masterExpanded)}
            >
              <span className="flex items-center gap-2"><Folder size={12} className="text-slate-400" /> Master Modules</span>
              {masterExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            </div>

            {masterExpanded && (
              <div className="mt-2 space-y-4">
                <div 
                  className="flex items-center justify-between pl-5 pr-3 py-1 text-[10px] font-bold text-slate-500 tracking-wider cursor-pointer hover:text-slate-300 transition-colors uppercase"
                  onClick={() => setClientExpanded(!clientExpanded)}
                >
                  <span className="flex items-center gap-2"><Settings size={12} className="text-slate-400" /> Client Settings</span>
                  {clientExpanded ? <ChevronUp size={10} /> : <ChevronDown size={10} />}
                </div>

                {clientExpanded && (
                  <ul className="pl-4 space-y-1">
                    {[
                      { id: 'client-master', label: 'Client Master', icon: <FileText size={14} /> },
                      { id: 'unit-master', label: 'Unit Master', icon: <FolderPlus size={14} /> },
                      { id: 'report-client', label: 'Report Client', icon: <FileSpreadsheet size={14} /> },
                      { id: 'report-unit', label: 'Report Unit', icon: <FileSpreadsheet size={14} /> },
                      { id: 'salary-breakup', label: 'Salary Rate Break Up', icon: <Percent size={14} /> },
                      { id: 'bill-breakup', label: 'Bill Rate Break Up', icon: <Percent size={14} /> }
                    ].map(link => (
                      <li key={link.id}>
                        <button
                          onClick={() => handleNavClick(link.id)}
                          className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                            activeSection === link.id 
                              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25 border-l-4 border-blue-400 scale-[1.02]' 
                              : 'text-slate-400 hover:bg-slate-900/60 hover:text-slate-100 hover:translate-x-0.5'
                          }`}
                        >
                          {link.icon}
                          {link.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* ==========================================
          MAIN SCROLLABLE CONTENT AREA
          ========================================== */}
      <main className="pl-64 flex-grow min-h-screen">
        <div className="p-8 max-w-7xl mx-auto space-y-12">

          {/* ==========================================
              SECTION 1: CLIENT MASTER
              ========================================== */}
          <section id="client-master" className="bg-white rounded-3xl border border-slate-200/50 shadow-md shadow-slate-100/30 p-8 hover:shadow-xl hover:shadow-slate-100/50 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-500"></div>
            
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
              <div>
                <h2 className="font-display font-bold text-xl text-slate-900 tracking-tight flex items-center gap-2">
                  <Building2 size={20} className="text-blue-500" /> Client Master
                </h2>
                <p className="text-xs text-slate-500 mt-1">Register new client companies and configure corporate details</p>
              </div>
            </div>

            <form onSubmit={handleSaveClientMaster} className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Left Form Grid */}
                <div className="space-y-6">
                  <div className="flex gap-3 items-end bg-slate-50/70 p-4.5 rounded-2xl border border-slate-100 shadow-inner">
                    <div className="flex-grow flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1"><Search size={12} /> Search ClientCode</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200 shadow-sm w-full" 
                        placeholder="Type Code (e.g. CLI1001)"
                        value={clientMaster.searchClientCode}
                        onChange={e => setClientMaster(prev => ({ ...prev, searchClientCode: e.target.value }))}
                      />
                    </div>
                    <button 
                      type="button" 
                      onClick={handleSearchClient}
                      className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-900 font-bold px-4 h-10 rounded-xl hover:shadow-lg hover:shadow-amber-400/20 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm shadow-amber-400/10"
                    >
                      <Search size={14} /> Get Data
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">ClientCode (Auto)</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 text-slate-500 outline-none cursor-not-allowed w-full shadow-inner" 
                        value={clientMaster.clientCode} 
                        readOnly 
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">OldClientCode</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200 shadow-sm w-full" 
                        value={clientMaster.oldClientCode}
                        onChange={e => setClientMaster(prev => ({ ...prev, oldClientCode: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                      Client Name <span className="text-rose-500">*</span>
                    </label>
                    <input 
                      type="text" 
                      className="form-input-required h-10 text-xs rounded-xl px-3.5 text-slate-700 placeholder:text-slate-400 focus:outline-none transition-all duration-200 w-full shadow-sm" 
                      placeholder="e.g. Acme Industries Ltd"
                      value={clientMaster.clientName}
                      onChange={e => setClientMaster(prev => ({ ...prev, clientName: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Office Address</label>
                    <textarea 
                      className="min-h-[80px] py-2.5 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200 shadow-sm w-full" 
                      placeholder="Corporate Head Office..."
                      value={clientMaster.address}
                      onChange={e => setClientMaster(prev => ({ ...prev, address: e.target.value }))}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Zone</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.zone}
                        onChange={e => setClientMaster(prev => ({ ...prev, zone: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Country</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.country}
                        onChange={e => setClientMaster(prev => ({ ...prev, country: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">State</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.state}
                        onChange={e => setClientMaster(prev => ({ ...prev, state: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">District</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.district}
                        onChange={e => setClientMaster(prev => ({ ...prev, district: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Branch</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.branch}
                        onChange={e => setClientMaster(prev => ({ ...prev, branch: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Area</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.area}
                        onChange={e => setClientMaster(prev => ({ ...prev, area: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-3">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Pin</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.pin}
                        onChange={e => setClientMaster(prev => ({ ...prev, pin: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Phone</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.phone}
                        onChange={e => setClientMaster(prev => ({ ...prev, phone: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Fax</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.fax}
                        onChange={e => setClientMaster(prev => ({ ...prev, fax: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">E-Mail</label>
                      <input 
                        type="email" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.email}
                        onChange={e => setClientMaster(prev => ({ ...prev, email: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Website</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.web}
                        placeholder="www.company.com"
                        onChange={e => setClientMaster(prev => ({ ...prev, web: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Nature of Services</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.natureOfServices}
                        onChange={e => setClientMaster(prev => ({ ...prev, natureOfServices: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Status</label>
                    <div className="flex gap-4 h-10 items-center">
                      {['Active', 'Terminate', 'Skip'].map(st => (
                        <label key={st} className="inline-flex items-center gap-1.5 cursor-pointer text-xs font-semibold text-slate-650 select-none">
                          <input 
                            type="radio" 
                            name="cStatus"
                            className="w-4 h-4 accent-blue-600 rounded-full"
                            checked={clientMaster.currentStatus === st}
                            onChange={() => setClientMaster(prev => ({ ...prev, currentStatus: st as any }))}
                          />
                          {st}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Category</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.clientCategory}
                        onChange={e => setClientMaster(prev => ({ ...prev, clientCategory: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Vertical</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.clientVertical}
                        onChange={e => setClientMaster(prev => ({ ...prev, clientVertical: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Security Deposit</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.securityDepositAmount}
                        onChange={e => setClientMaster(prev => ({ ...prev, securityDepositAmount: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">FDR/BG Ref</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.fdrDdNoBgNoDate}
                        onChange={e => setClientMaster(prev => ({ ...prev, fdrDdNoBgNoDate: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Maturity Date</label>
                      <input 
                        type="date" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.maturityDate}
                        onChange={e => setClientMaster(prev => ({ ...prev, maturityDate: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 items-center">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Refund Date</label>
                      <input 
                        type="date" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.refundDate}
                        onChange={e => setClientMaster(prev => ({ ...prev, refundDate: e.target.value }))}
                      />
                    </div>
                    <div className="pt-5 flex items-center h-10">
                      <label className="inline-flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-slate-700 select-none">
                        <input 
                          type="checkbox" 
                          className="w-4.5 h-4.5 accent-blue-600 rounded-lg border-slate-350"
                          checked={clientMaster.isCashVan} 
                          onChange={e => setClientMaster(prev => ({ ...prev, isCashVan: e.target.checked }))} 
                        />
                        Is Cash Van
                      </label>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Work Order No</label>
                      <input 
                        type="number" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.workOrderNo}
                        onChange={e => setClientMaster(prev => ({ ...prev, workOrderNo: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Work Order Date</label>
                      <input 
                        type="date" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.workOrderDate}
                        onChange={e => setClientMaster(prev => ({ ...prev, workOrderDate: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Agreement No</label>
                      <input 
                        type="number" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.agreementNo}
                        onChange={e => setClientMaster(prev => ({ ...prev, agreementNo: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Agreement Date</label>
                      <input 
                        type="date" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.agreementDate}
                        onChange={e => setClientMaster(prev => ({ ...prev, agreementDate: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Contract Date</label>
                      <input 
                        type="date" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.contractDate}
                        onChange={e => setClientMaster(prev => ({ ...prev, contractDate: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Contract Expired Date</label>
                      <input 
                        type="date" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm w-full" 
                        value={clientMaster.contractExpiredDate}
                        onChange={e => setClientMaster(prev => ({ ...prev, contractExpiredDate: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>

                {/* Right Form Panels */}
                <div className="space-y-6">
                  {/* Owner Info */}
                  <div className="bg-slate-50/40 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/50 hover:bg-white hover:border-slate-350 hover:shadow-md hover:shadow-slate-100/20 transition-all duration-300">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800 border-b border-slate-100 pb-2 mb-4">
                      <User size={14} className="text-blue-500" />
                      <span className="uppercase tracking-wider font-display text-[11px] text-slate-600">Owner Information</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Contact Name</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all w-full shadow-sm" 
                          value={clientMaster.ownerInfo.contactName}
                          onChange={e => handleContactChange('ownerInfo', 'contactName', e.target.value)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Designation</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all w-full shadow-sm" 
                          value={clientMaster.ownerInfo.designation}
                          onChange={e => handleContactChange('ownerInfo', 'designation', e.target.value)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Landline with Ext</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all w-full shadow-sm" 
                          value={clientMaster.ownerInfo.landlineWithExtn}
                          onChange={e => handleContactChange('ownerInfo', 'landlineWithExtn', e.target.value)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Mobile No</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all w-full shadow-sm" 
                          value={clientMaster.ownerInfo.mobileNo}
                          onChange={e => handleContactChange('ownerInfo', 'mobileNo', e.target.value)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5 col-span-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">E-Mail</label>
                        <input 
                          type="email" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all w-full shadow-sm" 
                          value={clientMaster.ownerInfo.email}
                          onChange={e => handleContactChange('ownerInfo', 'email', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Dealing Officer */}
                  <div className="bg-slate-50/40 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/50 hover:bg-white hover:border-slate-350 hover:shadow-md hover:shadow-slate-100/20 transition-all duration-300">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800 border-b border-slate-100 pb-2 mb-4">
                      <Briefcase size={14} className="text-blue-500" />
                      <span className="uppercase tracking-wider font-display text-[11px] text-slate-600">Dealing Officer</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Contact Name</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all w-full shadow-sm" 
                          value={clientMaster.dealingOfficer.contactName}
                          onChange={e => handleContactChange('dealingOfficer', 'contactName', e.target.value)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Designation</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all w-full shadow-sm" 
                          value={clientMaster.dealingOfficer.designation}
                          onChange={e => handleContactChange('dealingOfficer', 'designation', e.target.value)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Landline with Ext</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all w-full shadow-sm" 
                          value={clientMaster.dealingOfficer.landlineWithExtn}
                          onChange={e => handleContactChange('dealingOfficer', 'landlineWithExtn', e.target.value)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Mobile No</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all w-full shadow-sm" 
                          value={clientMaster.dealingOfficer.mobileNo}
                          onChange={e => handleContactChange('dealingOfficer', 'mobileNo', e.target.value)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5 col-span-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">E-Mail</label>
                        <input 
                          type="email" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all w-full shadow-sm" 
                          value={clientMaster.dealingOfficer.email}
                          onChange={e => handleContactChange('dealingOfficer', 'email', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Accounts Officer */}
                  <div className="bg-slate-50/40 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/50 hover:bg-white hover:border-slate-350 hover:shadow-md hover:shadow-slate-100/20 transition-all duration-300">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800 border-b border-slate-100 pb-2 mb-4">
                      <CreditCard size={14} className="text-blue-500" />
                      <span className="uppercase tracking-wider font-display text-[11px] text-slate-600">Accounts Officer</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Contact Name</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all w-full shadow-sm" 
                          value={clientMaster.accountsOfficer.contactName}
                          onChange={e => handleContactChange('accountsOfficer', 'contactName', e.target.value)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Designation</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all w-full shadow-sm" 
                          value={clientMaster.accountsOfficer.designation}
                          onChange={e => handleContactChange('accountsOfficer', 'designation', e.target.value)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Landline with Ext</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all w-full shadow-sm" 
                          value={clientMaster.accountsOfficer.landlineWithExtn}
                          onChange={e => handleContactChange('accountsOfficer', 'landlineWithExtn', e.target.value)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Mobile No</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all w-full shadow-sm" 
                          value={clientMaster.accountsOfficer.mobileNo}
                          onChange={e => handleContactChange('accountsOfficer', 'mobileNo', e.target.value)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5 col-span-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">E-Mail</label>
                        <input 
                          type="email" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all w-full shadow-sm" 
                          value={clientMaster.accountsOfficer.email}
                          onChange={e => handleContactChange('accountsOfficer', 'email', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* CRM details */}
                  <div className="bg-slate-50/40 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/50 hover:bg-white hover:border-slate-350 hover:shadow-md hover:shadow-slate-100/20 transition-all duration-300">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800 border-b border-slate-100 pb-2 mb-4">
                      <Layers size={14} className="text-blue-500" />
                      <span className="uppercase tracking-wider font-display text-[11px] text-slate-600">CRM Details</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">CRM Manager Name</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all w-full shadow-sm" 
                          value={clientMaster.crm.name}
                          onChange={e => setClientMaster(prev => ({ ...prev, crm: { ...prev.crm, name: e.target.value } }))}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Mobile No</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all w-full shadow-sm" 
                          value={clientMaster.crm.mobileNo}
                          onChange={e => setClientMaster(prev => ({ ...prev, crm: { ...prev.crm, mobileNo: e.target.value } }))}
                        />
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="flex justify-center gap-3 pt-6 border-t border-slate-100">
                <button type="submit" className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs font-bold rounded-full hover:shadow-lg hover:shadow-emerald-500/25 active:scale-95 transition-all duration-205 flex items-center gap-2 cursor-pointer border border-emerald-500/10 shadow-md">
                  <Save size={14} /> Save Client
                </button>
                <button type="button" onClick={() => handleReset('client')} className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-xs font-bold rounded-full hover:shadow-lg hover:shadow-blue-500/25 active:scale-95 transition-all duration-205 flex items-center gap-2 cursor-pointer border border-blue-500/10 shadow-md">
                  <RotateCcw size={14} /> Reset
                </button>
                <button type="button" onClick={() => handleClose('Client Master')} className="px-6 py-2.5 bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white text-xs font-bold rounded-full hover:shadow-lg hover:shadow-rose-500/25 active:scale-95 transition-all duration-205 flex items-center gap-2 cursor-pointer border border-rose-500/10 shadow-md">
                  <XCircle size={14} /> Close
                </button>
              </div>
            </form>
          </section>

          {/* ==========================================
              SECTION 2: UNIT MASTER
              ========================================== */}
          <section id="unit-master" className="bg-white rounded-3xl border border-slate-200/50 shadow-md shadow-slate-100/30 p-8 hover:shadow-xl hover:shadow-slate-100/50 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-500"></div>

            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
              <div>
                <h2 className="font-display font-bold text-xl text-slate-900 tracking-tight flex items-center gap-2">
                  <FolderPlus size={20} className="text-indigo-500" /> Unit Master
                </h2>
                <p className="text-xs text-slate-500 mt-1">Define operational unit parameters, shipping, billing, and services</p>
              </div>
            </div>

            <form onSubmit={handleSaveUnitMaster} className="space-y-8">
              {/* Filter bar */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 bg-slate-50/70 p-5 rounded-2xl border border-slate-150 shadow-inner mb-8">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">Branch Filter</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                    value={unitMaster.branch}
                    placeholder="Enter branch name"
                    onChange={e => setUnitMaster(prev => ({ ...prev, branch: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1"><Search size={12} /> Search UnitCode</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                    value={unitMaster.searchUnitCode}
                    placeholder="e.g. UNT5001"
                    onChange={e => setUnitMaster(prev => ({ ...prev, searchUnitCode: e.target.value }))}
                  />
                </div>
                <div className="flex items-end">
                  <button 
                    type="button" 
                    onClick={handleSearchUnit}
                    className="w-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-900 font-bold px-4 h-10 rounded-xl hover:shadow-lg hover:shadow-amber-400/20 active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm shadow-amber-400/10"
                  >
                    <Search size={14} /> Get Data
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Left Side Fields */}
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Client</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.client}
                        onChange={e => setUnitMaster(prev => ({ ...prev, client: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">UnitCode (Auto)</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 text-slate-500 cursor-not-allowed outline-none w-full shadow-inner" 
                        value={unitMaster.unitCode} 
                        readOnly 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Old UnitCode</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.oldUnitCode}
                        onChange={e => setUnitMaster(prev => ({ ...prev, oldUnitCode: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Unit Name (Shipped To)</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.unitName}
                        onChange={e => setUnitMaster(prev => ({ ...prev, unitName: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="flex gap-4 items-end">
                    <div className="flex-grow flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Print Name (Billed To)</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed" 
                        disabled={!unitMaster.printNameEnabled}
                        value={unitMaster.printName}
                        onChange={e => setUnitMaster(prev => ({ ...prev, printName: e.target.value }))}
                      />
                    </div>
                    <div className="pb-2.5 flex items-center h-10">
                      <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 select-none">
                        <input 
                          type="checkbox" 
                          className="w-4.5 h-4.5 accent-indigo-600 rounded-lg border-slate-350"
                          checked={unitMaster.printNameEnabled} 
                          onChange={e => setUnitMaster(prev => ({ ...prev, printNameEnabled: e.target.checked }))} 
                        />
                        Enable
                      </label>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Address (Shipped To)</label>
                    <textarea 
                      className="min-h-[80px] py-2.5 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                      value={unitMaster.addressShippedTo}
                      onChange={e => setUnitMaster(prev => ({ ...prev, addressShippedTo: e.target.value }))}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Print Address (Billed To)</label>
                    <textarea 
                      className="min-h-[80px] py-2.5 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                      value={unitMaster.printAddressBilledTo}
                      onChange={e => setUnitMaster(prev => ({ ...prev, printAddressBilledTo: e.target.value }))}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Country</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.country}
                        onChange={e => setUnitMaster(prev => ({ ...prev, country: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Billing To State</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.billingToState}
                        onChange={e => setUnitMaster(prev => ({ ...prev, billingToState: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">State</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.state}
                        onChange={e => setUnitMaster(prev => ({ ...prev, state: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Billing GSTIN</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.billingGstin}
                        onChange={e => setUnitMaster(prev => ({ ...prev, billingGstin: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">District</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.district}
                        onChange={e => setUnitMaster(prev => ({ ...prev, district: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Billing From State</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.billingFromState}
                        onChange={e => setUnitMaster(prev => ({ ...prev, billingFromState: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">GSTIN</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.gstin}
                        onChange={e => setUnitMaster(prev => ({ ...prev, gstin: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Place of Supply</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.placeOfSupply}
                        onChange={e => setUnitMaster(prev => ({ ...prev, placeOfSupply: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Branch</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.branchField}
                        onChange={e => setUnitMaster(prev => ({ ...prev, branchField: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Site At</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.siteAt}
                        onChange={e => setUnitMaster(prev => ({ ...prev, siteAt: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Field Area</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.fieldArea}
                        onChange={e => setUnitMaster(prev => ({ ...prev, fieldArea: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">PinCode</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.pinCode}
                        onChange={e => setUnitMaster(prev => ({ ...prev, pinCode: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Phone</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.phone}
                        onChange={e => setUnitMaster(prev => ({ ...prev, phone: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">FAX</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.fax}
                        onChange={e => setUnitMaster(prev => ({ ...prev, fax: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Email</label>
                      <input 
                        type="email" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.email}
                        onChange={e => setUnitMaster(prev => ({ ...prev, email: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">No of Emp</label>
                      <input 
                        type="number" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.noOfEmp}
                        onChange={e => setUnitMaster(prev => ({ ...prev, noOfEmp: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Work order No</label>
                      <input 
                        type="number" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.workOrderNo}
                        onChange={e => setUnitMaster(prev => ({ ...prev, workOrderNo: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Work order Date</label>
                      <input 
                        type="date" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.workOrderDate}
                        onChange={e => setUnitMaster(prev => ({ ...prev, workOrderDate: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Work Start Date</label>
                      <input 
                        type="date" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.workStartDate}
                        onChange={e => setUnitMaster(prev => ({ ...prev, workStartDate: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Agr. No</label>
                      <input 
                        type="number" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.agrNo}
                        onChange={e => setUnitMaster(prev => ({ ...prev, agrNo: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Agr Date</label>
                      <input 
                        type="date" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.agrDate}
                        onChange={e => setUnitMaster(prev => ({ ...prev, agrDate: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                        Agr Exp Date <span className="text-rose-500">*</span>
                      </label>
                      <input 
                        type="date" 
                        className="form-input-required h-10 text-xs rounded-xl px-3 text-slate-700 focus:outline-none transition-all duration-200 w-full shadow-sm" 
                        value={unitMaster.agrExpDate}
                        onChange={e => setUnitMaster(prev => ({ ...prev, agrExpDate: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Contact Name</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.contactName}
                        onChange={e => setUnitMaster(prev => ({ ...prev, contactName: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Designation</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.designation}
                        onChange={e => setUnitMaster(prev => ({ ...prev, designation: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Phone</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.phoneField}
                        onChange={e => setUnitMaster(prev => ({ ...prev, phoneField: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Email</label>
                      <input 
                        type="email" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.emailField}
                        onChange={e => setUnitMaster(prev => ({ ...prev, emailField: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Landline with Ext</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.landlineWithExtn}
                        onChange={e => setUnitMaster(prev => ({ ...prev, landlineWithExtn: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Opening (₹)</label>
                      <input 
                        type="number" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.opening}
                        onChange={e => setUnitMaster(prev => ({ ...prev, opening: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Zone</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.zone}
                        onChange={e => setUnitMaster(prev => ({ ...prev, zone: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Service Tax No</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.serviceTaxNo}
                        onChange={e => setUnitMaster(prev => ({ ...prev, serviceTaxNo: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">PAN Card No</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.panCardNo}
                        placeholder="ABCDE1234F"
                        onChange={e => setUnitMaster(prev => ({ ...prev, panCardNo: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Tin No</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.tinNo}
                        onChange={e => setUnitMaster(prev => ({ ...prev, tinNo: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Tan No</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.tanNo}
                        onChange={e => setUnitMaster(prev => ({ ...prev, tanNo: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">ROC</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.roc}
                        onChange={e => setUnitMaster(prev => ({ ...prev, roc: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Wages Revision</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.wagesRevision}
                        onChange={e => setUnitMaster(prev => ({ ...prev, wagesRevision: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Renewal Letter Date</label>
                      <input 
                        type="date" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.renewalLetterSendDate}
                        onChange={e => setUnitMaster(prev => ({ ...prev, renewalLetterSendDate: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Controller</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.controller}
                        onChange={e => setUnitMaster(prev => ({ ...prev, controller: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Salary Transferred By</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.salaryTransferredBy}
                        onChange={e => setUnitMaster(prev => ({ ...prev, salaryTransferredBy: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Remark (MIS)</label>
                    <textarea 
                      className="min-h-[80px] py-2.5 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                      placeholder="Internal MIS notes..."
                      value={unitMaster.remarkMis}
                      onChange={e => setUnitMaster(prev => ({ ...prev, remarkMis: e.target.value }))}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="pt-2 flex items-center h-10">
                      <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 select-none">
                        <input 
                          type="checkbox" 
                          className="w-4.5 h-4.5 accent-indigo-600 rounded-lg border-slate-350"
                          checked={unitMaster.isUniformFree} 
                          onChange={e => setUnitMaster(prev => ({ ...prev, isUniformFree: e.target.checked }))} 
                        />
                        Is Uniform Free
                      </label>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Client Services</label>
                      <div className="flex flex-col gap-2 mt-1">
                        {['Housekeeping Service', 'Manpower Service', 'Security Services'].map(serv => (
                          <label key={serv} className="inline-flex items-center gap-2.5 cursor-pointer text-xs text-slate-650 select-none">
                            <input 
                              type="checkbox"
                              className="w-4.5 h-4.5 accent-indigo-600 rounded-lg border-slate-350"
                              checked={unitMaster.clientServices.includes(serv)}
                              onChange={e => {
                                const list = [...unitMaster.clientServices];
                                if (e.target.checked) {
                                  list.push(serv);
                                } else {
                                  const idx = list.indexOf(serv);
                                  if (idx > -1) list.splice(idx, 1);
                                }
                                setUnitMaster(prev => ({ ...prev, clientServices: list }));
                              }}
                            />
                            {serv}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Enclosures</label>
                    <textarea 
                      className="min-h-[80px] py-2.5 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                      placeholder="Mention documents enclosed..."
                      value={unitMaster.enclosure}
                      onChange={e => setUnitMaster(prev => ({ ...prev, enclosure: e.target.value }))}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Current Status</label>
                      <div className="flex gap-4 h-10 items-center">
                        {['Active', 'Terminate'].map(st => (
                          <label key={st} className="inline-flex items-center gap-1.5 cursor-pointer text-xs font-semibold text-slate-705 select-none">
                            <input 
                              type="radio" 
                              name="uStatus"
                              className="w-4 h-4 accent-indigo-600 rounded-full"
                              checked={unitMaster.currentStatus === st}
                              onChange={() => setUnitMaster(prev => ({ ...prev, currentStatus: st as any }))}
                            />
                            {st}
                          </label>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5 col-span-2">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Reason</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.reason}
                        placeholder="Status Reason"
                        onChange={e => setUnitMaster(prev => ({ ...prev, reason: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Completion Date</label>
                      <input 
                        type="date" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.workCompletionDate}
                        onChange={e => setUnitMaster(prev => ({ ...prev, workCompletionDate: e.target.value }))}
                      />
                    </div>
                    <div className="pt-5 flex items-center h-10">
                      <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 select-none">
                        <input 
                          type="checkbox" 
                          className="w-4.5 h-4.5 accent-indigo-600 rounded-lg border-slate-350"
                          checked={unitMaster.isEventUnit} 
                          onChange={e => setUnitMaster(prev => ({ ...prev, isEventUnit: e.target.checked }))} 
                        />
                        Is Event Unit
                      </label>
                    </div>
                    <div className="pt-5 flex items-center h-10">
                      <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 select-none">
                        <input 
                          type="checkbox" 
                          className="w-4.5 h-4.5 accent-indigo-600 rounded-lg border-slate-350"
                          checked={unitMaster.isTenderUnit} 
                          onChange={e => setUnitMaster(prev => ({ ...prev, isTenderUnit: e.target.checked }))} 
                        />
                        Is Tender Unit
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Executive</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.executive}
                        onChange={e => setUnitMaster(prev => ({ ...prev, executive: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Vendor Code</label>
                      <input 
                        type="text" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm w-full" 
                        value={unitMaster.vendorCode}
                        onChange={e => setUnitMaster(prev => ({ ...prev, vendorCode: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>

                {/* Right Side Panels */}
                <div className="space-y-6">
                  {/* Accounts Officer */}
                  <div className="bg-slate-50/40 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/50 hover:bg-white hover:border-slate-350 hover:shadow-md hover:shadow-slate-100/20 transition-all duration-300">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800 border-b border-slate-100 pb-2 mb-4">
                      <CreditCard size={14} className="text-indigo-500" />
                      <span className="uppercase tracking-wider font-display text-[11px] text-slate-600">Accounts Officer</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Contact Name</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all w-full shadow-sm" 
                          value={unitMaster.accountsOfficer.contactName}
                          onChange={e => handleContactChange('accountsOfficer', 'contactName', e.target.value, true)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Designation</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all w-full shadow-sm" 
                          value={unitMaster.accountsOfficer.designation}
                          onChange={e => handleContactChange('accountsOfficer', 'designation', e.target.value, true)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Landline with Ext</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all w-full shadow-sm" 
                          value={unitMaster.accountsOfficer.landlineWithExtn}
                          onChange={e => handleContactChange('accountsOfficer', 'landlineWithExtn', e.target.value, true)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Mobile No</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all w-full shadow-sm" 
                          value={unitMaster.accountsOfficer.mobileNo}
                          onChange={e => handleContactChange('accountsOfficer', 'mobileNo', e.target.value, true)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5 col-span-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">E-Mail</label>
                        <input 
                          type="email" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all w-full shadow-sm" 
                          value={unitMaster.accountsOfficer.email}
                          onChange={e => handleContactChange('accountsOfficer', 'email', e.target.value, true)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Operation Department */}
                  <div className="bg-slate-50/40 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/50 hover:bg-white hover:border-slate-350 hover:shadow-md hover:shadow-slate-100/20 transition-all duration-300">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800 border-b border-slate-100 pb-2 mb-4">
                      <Briefcase size={14} className="text-indigo-500" />
                      <span className="uppercase tracking-wider font-display text-[11px] text-slate-600">Operation Department</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Contact Name</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all w-full shadow-sm" 
                          value={unitMaster.operationDept.contactName}
                          onChange={e => handleContactChange('operationDept', 'contactName', e.target.value, true)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Designation</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all w-full shadow-sm" 
                          value={unitMaster.operationDept.designation}
                          onChange={e => handleContactChange('operationDept', 'designation', e.target.value, true)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Landline with Ext</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all w-full shadow-sm" 
                          value={unitMaster.operationDept.landlineWithExtn}
                          onChange={e => handleContactChange('operationDept', 'landlineWithExtn', e.target.value, true)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Mobile No</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all w-full shadow-sm" 
                          value={unitMaster.operationDept.mobileNo}
                          onChange={e => handleContactChange('operationDept', 'mobileNo', e.target.value, true)}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5 col-span-2">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">E-Mail</label>
                        <input 
                          type="email" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all w-full shadow-sm" 
                          value={unitMaster.operationDept.email}
                          onChange={e => handleContactChange('operationDept', 'email', e.target.value, true)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Bill Terms */}
                  <div className="bg-slate-50/40 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/50 hover:bg-white hover:border-slate-350 hover:shadow-md hover:shadow-slate-100/20 transition-all duration-300">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-800 border-b border-slate-100 pb-2 mb-4">
                      <Settings size={14} className="text-indigo-500" />
                      <span className="uppercase tracking-wider font-display text-[11px] text-slate-600">Bill Terms</span>
                    </div>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">Bill Type</label>
                          <input 
                            type="text" 
                            className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all w-full shadow-sm" 
                            value={unitMaster.billTerms.billType}
                            onChange={e => setUnitMaster(prev => ({ 
                              ...prev, 
                              billTerms: { ...prev.billTerms, billType: e.target.value } 
                            }))}
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">Bill Generate Type</label>
                          <input 
                            type="text" 
                            className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all w-full shadow-sm" 
                            value={unitMaster.billTerms.billGenerateType}
                            onChange={e => setUnitMaster(prev => ({ 
                              ...prev, 
                              billTerms: { ...prev.billTerms, billGenerateType: e.target.value } 
                            }))}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">Print Format</label>
                          <input 
                            type="text" 
                            className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all w-full shadow-sm" 
                            value={unitMaster.billTerms.printFormat}
                            onChange={e => setUnitMaster(prev => ({ 
                              ...prev, 
                              billTerms: { ...prev.billTerms, printFormat: e.target.value } 
                            }))}
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">Bank</label>
                          <input 
                            type="text" 
                            className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all w-full shadow-sm" 
                            value={unitMaster.billTerms.bank}
                            onChange={e => setUnitMaster(prev => ({ 
                              ...prev, 
                              billTerms: { ...prev.billTerms, bank: e.target.value } 
                            }))}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-x-4 gap-y-3 p-3.5 bg-white rounded-xl border border-slate-200 shadow-inner">
                        {[
                          { label: 'Bill Not Create', key: 'isBillNotCreate' },
                          { label: 'GST Applicable', key: 'gstApplicable' },
                          { label: 'IGST Applicable', key: 'igstApplicable' },
                          { label: 'Union Territory', key: 'unionTerritory' },
                          { label: 'System Billing', key: 'systemBilling' },
                          { label: 'Billing In Decimal', key: 'isBillingInDecimal' }
                        ].map(item => (
                          <label key={item.key} className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-650 select-none">
                            <input 
                              type="checkbox"
                              className="w-4 h-4 accent-indigo-650 rounded-md"
                              checked={(unitMaster.billTerms as any)[item.key]}
                              onChange={e => setUnitMaster(prev => ({
                                ...prev,
                                billTerms: { ...prev.billTerms, [item.key]: e.target.checked }
                              }))}
                            />
                            {item.label}
                          </label>
                        ))}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Contract Period Shown</label>
                        <input 
                          type="text" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all w-full shadow-sm" 
                          value={unitMaster.billTerms.contractPeriodShown}
                          placeholder="e.g. Contract active span details"
                          onChange={e => setUnitMaster(prev => ({ 
                            ...prev, 
                            billTerms: { ...prev.billTerms, contractPeriodShown: e.target.value } 
                          }))}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">PF Code</label>
                          <input 
                            type="text" 
                            className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all w-full shadow-sm" 
                            value={unitMaster.billTerms.pfCode}
                            onChange={e => setUnitMaster(prev => ({ 
                              ...prev, 
                              billTerms: { ...prev.billTerms, pfCode: e.target.value } 
                            }))}
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-bold text-slate-500 uppercase">ESIC Code</label>
                          <input 
                            type="text" 
                            className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all w-full shadow-sm" 
                            value={unitMaster.billTerms.esicCode}
                            onChange={e => setUnitMaster(prev => ({ 
                              ...prev, 
                              billTerms: { ...prev.billTerms, esicCode: e.target.value } 
                            }))}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="flex justify-center gap-3 pt-6 border-t border-slate-100">
                <button type="submit" className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs font-bold rounded-full hover:shadow-lg hover:shadow-emerald-500/25 active:scale-95 transition-all duration-205 flex items-center gap-2 cursor-pointer border border-emerald-500/10 shadow-md">
                  <Save size={14} /> Save Unit
                </button>
                <button type="button" onClick={() => handleReset('unit')} className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-xs font-bold rounded-full hover:shadow-lg hover:shadow-blue-500/25 active:scale-95 transition-all duration-205 flex items-center gap-2 cursor-pointer border border-blue-500/10 shadow-md">
                  <RotateCcw size={14} /> Reset
                </button>
                <button type="button" onClick={() => handleClose('Unit Master')} className="px-6 py-2.5 bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white text-xs font-bold rounded-full hover:shadow-lg hover:shadow-rose-500/25 active:scale-95 transition-all duration-205 flex items-center gap-2 cursor-pointer border border-rose-500/10 shadow-md">
                  <XCircle size={14} /> Close
                </button>
              </div>
            </form>
          </section>

          {/* ==========================================
              SECTION 3: REPORT CLIENT
              ========================================== */}
          <section id="report-client" className="bg-white rounded-3xl border border-slate-200/50 shadow-md shadow-slate-100/30 p-8 hover:shadow-xl hover:shadow-slate-100/50 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500"></div>

            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
              <div>
                <h2 className="font-display font-bold text-xl text-slate-900 tracking-tight flex items-center gap-2">
                  <FileText size={20} className="text-emerald-500" /> Report Client
                </h2>
                <p className="text-xs text-slate-500 mt-1">Filter and export client registry lists</p>
              </div>
            </div>

            <form onSubmit={handleRunClientReport} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Country</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all shadow-sm w-full" 
                    value={reportClient.country}
                    onChange={e => setReportClient(prev => ({ ...prev, country: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">State</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all shadow-sm w-full" 
                    value={reportClient.state}
                    onChange={e => setReportClient(prev => ({ ...prev, state: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">District</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all shadow-sm w-full" 
                    value={reportClient.district}
                    onChange={e => setReportClient(prev => ({ ...prev, district: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Branch</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all shadow-sm w-full" 
                    value={reportClient.branch}
                    onChange={e => setReportClient(prev => ({ ...prev, branch: e.target.value }))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Field Area</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all shadow-sm w-full" 
                    value={reportClient.fieldArea}
                    onChange={e => setReportClient(prev => ({ ...prev, fieldArea: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Client Category</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all shadow-sm w-full" 
                    value={reportClient.clientCategory}
                    onChange={e => setReportClient(prev => ({ ...prev, clientCategory: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Client Vertical</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all shadow-sm w-full" 
                    value={reportClient.clientVertical}
                    onChange={e => setReportClient(prev => ({ ...prev, clientVertical: e.target.value }))}
                  />
                </div>
              </div>

              <div className="flex gap-3 justify-end pt-3 border-t border-slate-100">
                <button type="submit" className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs font-bold rounded-full hover:shadow-lg hover:shadow-emerald-500/25 active:scale-95 transition-all duration-205 flex items-center gap-2 cursor-pointer border border-emerald-500/10 shadow-md">
                  <FileText size={14} /> Show Report
                </button>
                <button type="button" onClick={() => handleReset('report-client')} className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-xs font-bold rounded-full hover:shadow-lg hover:shadow-blue-500/25 active:scale-95 transition-all duration-205 flex items-center gap-2 cursor-pointer border border-blue-500/10 shadow-md">
                  <RotateCcw size={14} /> Reset
                </button>
              </div>
            </form>

            {/* Results Table */}
            {hasSearchedClient && (
              <div className="mt-8 border border-slate-200/80 rounded-2xl overflow-hidden shadow-inner bg-slate-50/50">
                <div className="px-5 py-4 bg-slate-150 border-b border-slate-200 text-xs font-bold text-slate-800 flex justify-between items-center">
                  <span className="font-display uppercase tracking-wider text-[11px] text-slate-700">Query Results</span>
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/50 px-2.5 py-0.5 rounded-full text-[10px] font-bold">{clientReportResults.length} records</span>
                </div>
                {clientReportResults.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-100 text-slate-500 font-bold border-b border-slate-200 uppercase tracking-wider text-[10px]">
                          <th className="p-4 pl-6">Client Code</th>
                          <th className="p-4">Client Name</th>
                          <th className="p-4">Zone</th>
                          <th className="p-4">State</th>
                          <th className="p-4">Nature of Services</th>
                          <th className="p-4 pr-6">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {clientReportResults.map((client, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/40 transition-colors">
                            <td className="p-4 pl-6 font-semibold text-slate-900">{client.clientCode}</td>
                            <td className="p-4 font-semibold text-slate-750">{client.clientName}</td>
                            <td className="p-4 text-slate-600">{client.zone || '—'}</td>
                            <td className="p-4 text-slate-600">{client.state || '—'}</td>
                            <td className="p-4 text-slate-500">{client.natureOfServices || '—'}</td>
                            <td className="p-4 pr-6">
                              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border ${
                                client.currentStatus === 'Active' 
                                  ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' 
                                  : 'bg-rose-500/10 text-rose-600 border-rose-500/20'
                              }`}>
                                {client.currentStatus}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="p-12 text-center text-slate-400 font-medium bg-white">
                    No matching client records found.
                  </div>
                )}
              </div>
            )}
          </section>

          {/* ==========================================
              SECTION 4: REPORT UNIT
              ========================================== */}
          <section id="report-unit" className="bg-white rounded-3xl border border-slate-200/50 shadow-md shadow-slate-100/30 p-8 hover:shadow-xl hover:shadow-slate-100/50 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-teal-500"></div>

            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
              <div>
                <h2 className="font-display font-bold text-xl text-slate-900 tracking-tight flex items-center gap-2">
                  <FileSpreadsheet size={20} className="text-teal-500" /> Report Unit
                </h2>
                <p className="text-xs text-slate-500 mt-1">Filter and export site level database listings</p>
              </div>
            </div>

            <form onSubmit={handleRunUnitReport} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Country</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 transition-all shadow-sm w-full" 
                    value={reportUnit.country}
                    onChange={e => setReportUnit(prev => ({ ...prev, country: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">State</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 transition-all shadow-sm w-full" 
                    value={reportUnit.state}
                    onChange={e => setReportUnit(prev => ({ ...prev, state: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">District</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 transition-all shadow-sm w-full" 
                    value={reportUnit.district}
                    onChange={e => setReportUnit(prev => ({ ...prev, district: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Branch</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 transition-all shadow-sm w-full" 
                    value={reportUnit.branch}
                    onChange={e => setReportUnit(prev => ({ ...prev, branch: e.target.value }))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Field Area</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 transition-all shadow-sm w-full" 
                    value={reportUnit.fieldArea}
                    onChange={e => setReportUnit(prev => ({ ...prev, fieldArea: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Client Name</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 transition-all shadow-sm w-full" 
                    value={reportUnit.client}
                    onChange={e => setReportUnit(prev => ({ ...prev, client: e.target.value }))}
                  />
                </div>
              </div>

              {/* Agreement Range Filters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50/45 p-6 rounded-2xl border border-slate-200/80 shadow-inner">
                <div className="space-y-4">
                  <label className="inline-flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-slate-750 select-none">
                    <input 
                      type="checkbox" 
                      className="w-4.5 h-4.5 accent-teal-600 rounded-lg border-slate-350"
                      checked={reportUnit.agreementDateEnabled} 
                      onChange={e => setReportUnit(prev => ({ ...prev, agreementDateEnabled: e.target.checked }))} 
                    />
                    Filter by Agreement Date
                  </label>
                  <div className={`grid grid-cols-2 gap-4 transition-opacity duration-200 ${reportUnit.agreementDateEnabled ? 'opacity-100' : 'opacity-40'}`}>
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">From</span>
                      <input 
                        type="date" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-750 focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed transition-all shadow-sm w-full" 
                        disabled={!reportUnit.agreementDateEnabled}
                        value={reportUnit.agreementDateFrom}
                        onChange={e => setReportUnit(prev => ({ ...prev, agreementDateFrom: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">To</span>
                      <input 
                        type="date" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-750 focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed transition-all shadow-sm w-full" 
                        disabled={!reportUnit.agreementDateEnabled}
                        value={reportUnit.agreementDateTo}
                        onChange={e => setReportUnit(prev => ({ ...prev, agreementDateTo: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="inline-flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-slate-750 select-none">
                    <input 
                      type="checkbox" 
                      className="w-4.5 h-4.5 accent-teal-600 rounded-lg border-slate-350"
                      checked={reportUnit.agreementExpiryDateEnabled} 
                      onChange={e => setReportUnit(prev => ({ ...prev, agreementExpiryDateEnabled: e.target.checked }))} 
                    />
                    Filter by Agreement Expiry
                  </label>
                  <div className={`grid grid-cols-2 gap-4 transition-opacity duration-200 ${reportUnit.agreementExpiryDateEnabled ? 'opacity-100' : 'opacity-40'}`}>
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">From</span>
                      <input 
                        type="date" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-750 focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed transition-all shadow-sm w-full" 
                        disabled={!reportUnit.agreementExpiryDateEnabled}
                        value={reportUnit.agreementExpiryDateFrom}
                        onChange={e => setReportUnit(prev => ({ ...prev, agreementExpiryDateFrom: e.target.value }))}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">To</span>
                      <input 
                        type="date" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-750 focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed transition-all shadow-sm w-full" 
                        disabled={!reportUnit.agreementExpiryDateEnabled}
                        value={reportUnit.agreementExpiryDateTo}
                        onChange={e => setReportUnit(prev => ({ ...prev, agreementExpiryDateTo: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Insert Date From</label>
                  <input 
                    type="date" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-750 focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 transition-all shadow-sm w-full" 
                    value={reportUnit.insertDateFrom}
                    onChange={e => setReportUnit(prev => ({ ...prev, insertDateFrom: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Insert Date To</label>
                  <input 
                    type="date" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-750 focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 transition-all shadow-sm w-full" 
                    value={reportUnit.insertDateTo}
                    onChange={e => setReportUnit(prev => ({ ...prev, insertDateTo: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Status Filter</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-750 focus:outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 transition-all shadow-sm w-full" 
                    value={reportUnit.status}
                    placeholder="e.g. Unhide / Active"
                    onChange={e => setReportUnit(prev => ({ ...prev, status: e.target.value }))}
                  />
                </div>
              </div>

              <div className="flex gap-3 justify-end pt-3 border-t border-slate-100">
                <button type="submit" className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs font-bold rounded-full hover:shadow-lg hover:shadow-emerald-500/25 active:scale-95 transition-all duration-205 flex items-center gap-2 cursor-pointer border border-emerald-500/10 shadow-md">
                  <FileText size={14} /> Show Report
                </button>
                <button type="button" onClick={() => handleReset('report-unit')} className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-xs font-bold rounded-full hover:shadow-lg hover:shadow-blue-500/25 active:scale-95 transition-all duration-205 flex items-center gap-2 cursor-pointer border border-blue-500/10 shadow-md">
                  <RotateCcw size={14} /> Reset
                </button>
              </div>
            </form>

            {/* Results Table */}
            {hasSearchedUnit && (
              <div className="mt-8 border border-slate-200/80 rounded-2xl overflow-hidden shadow-inner bg-slate-50/50">
                <div className="px-5 py-4 bg-slate-150 border-b border-slate-200 text-xs font-bold text-slate-800 flex justify-between items-center">
                  <span className="font-display uppercase tracking-wider text-[11px] text-slate-700">Query Results</span>
                  <span className="bg-teal-50 text-teal-700 border border-teal-200/50 px-2.5 py-0.5 rounded-full text-[10px] font-bold">{unitReportResults.length} records</span>
                </div>
                {unitReportResults.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-100 text-slate-500 font-bold border-b border-slate-200 uppercase tracking-wider text-[10px]">
                          <th className="p-4 pl-6">Unit Code</th>
                          <th className="p-4">Unit Name</th>
                          <th className="p-4">Client Name</th>
                          <th className="p-4">Branch</th>
                          <th className="p-4">Employees</th>
                          <th className="p-4">Agr. Expiry</th>
                          <th className="p-4 pr-6">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {unitReportResults.map((unit, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/40 transition-colors">
                            <td className="p-4 pl-6 font-semibold text-slate-900">{unit.unitCode}</td>
                            <td className="p-4 font-semibold text-slate-750">{unit.unitName}</td>
                            <td className="p-4 text-slate-700">{unit.client}</td>
                            <td className="p-4 text-slate-600">{unit.branchField || '—'}</td>
                            <td className="p-4 text-slate-600 font-medium">{unit.noOfEmp || '0'}</td>
                            <td className="p-4 text-slate-500">{unit.agrExpDate}</td>
                            <td className="p-4 pr-6">
                              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border ${
                                unit.currentStatus === 'Active' 
                                  ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' 
                                  : 'bg-rose-500/10 text-rose-600 border-rose-500/20'
                              }`}>
                                {unit.currentStatus}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="p-12 text-center text-slate-400 font-medium bg-white">
                    No matching unit records found.
                  </div>
                )}
              </div>
            )}
          </section>

          {/* ==========================================
              SECTION 5: SALARY RATE BREAK UP
              ========================================== */}
          <section id="salary-breakup" className="bg-white rounded-3xl border border-slate-200/50 shadow-md shadow-slate-100/30 p-8 hover:shadow-xl hover:shadow-slate-100/50 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-amber-500"></div>

            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
              <div>
                <h2 className="font-display font-bold text-xl text-slate-900 tracking-tight flex items-center gap-2">
                  <Percent size={20} className="text-amber-500" /> Salary Rate Break Up
                </h2>
                <p className="text-xs text-slate-500 mt-1">Determine staff salary sheets and statutory deductions</p>
              </div>
            </div>

            <form onSubmit={handleSaveSalaryBreakup} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Branch</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all shadow-sm w-full" 
                    value={salaryBreakup.branch}
                    onChange={e => setSalaryBreakup(prev => ({ ...prev, branch: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Client</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all shadow-sm w-full" 
                    value={salaryBreakup.client}
                    onChange={e => setSalaryBreakup(prev => ({ ...prev, client: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Unit</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all shadow-sm w-full" 
                    value={salaryBreakup.unit}
                    onChange={e => setSalaryBreakup(prev => ({ ...prev, unit: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Shift</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all shadow-sm w-full" 
                    value={salaryBreakup.shift}
                    onChange={e => setSalaryBreakup(prev => ({ ...prev, shift: e.target.value }))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Service</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all shadow-sm w-full" 
                    value={salaryBreakup.service}
                    onChange={e => setSalaryBreakup(prev => ({ ...prev, service: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    Nos <span className="text-rose-500">*</span>
                  </label>
                  <input 
                    type="text" 
                    className="form-input-required h-10 text-xs rounded-xl px-3.5 text-slate-700 placeholder:text-slate-400 focus:outline-none transition-all duration-200 w-full shadow-sm" 
                    placeholder="e.g. 15 Guard Staff"
                    value={salaryBreakup.nos}
                    onChange={e => setSalaryBreakup(prev => ({ ...prev, nos: e.target.value }))}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Month Days</label>
                  <input 
                    type="number" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all shadow-sm w-full" 
                    value={salaryBreakup.monthDays}
                    onChange={e => setSalaryBreakup(prev => ({ ...prev, monthDays: Number(e.target.value) }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Service Print Name</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all shadow-sm w-full" 
                    value={salaryBreakup.servicePrintName}
                    onChange={e => setSalaryBreakup(prev => ({ ...prev, servicePrintName: e.target.value }))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Remarks</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all shadow-sm w-full" 
                    value={salaryBreakup.remark}
                    placeholder="Salary calculation note"
                    onChange={e => setSalaryBreakup(prev => ({ ...prev, remark: e.target.value }))}
                  />
                </div>
                <div className="flex gap-6 h-10 items-center pl-2 pt-2">
                  <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-705 select-none">
                    <input 
                      type="checkbox" 
                      className="w-4.5 h-4.5 accent-amber-500 rounded-lg border-slate-350"
                      checked={salaryBreakup.is2625Days} 
                      onChange={e => setSalaryBreakup(prev => ({ ...prev, is2625Days: e.target.checked }))} 
                    />
                    26-25 Days Cycle
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-705 select-none">
                    <input 
                      type="checkbox" 
                      className="w-4.5 h-4.5 accent-amber-500 rounded-lg border-slate-350"
                      checked={salaryBreakup.notAService} 
                      onChange={e => setSalaryBreakup(prev => ({ ...prev, notAService: e.target.checked }))} 
                    />
                    Not A Service
                  </label>
                </div>
              </div>

              {/* Two Column Breakup Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Left: BreakUp table */}
                <div className="border border-slate-200/80 rounded-2xl overflow-hidden bg-white shadow-sm flex flex-col">
                  <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white text-[11px] font-bold px-5 py-3.5 tracking-wider uppercase flex justify-between shadow-sm">
                    <span className="font-display">Salary Breakup</span>
                    <span className="font-display">Values (₹)</span>
                  </div>

                  <div className="divide-y divide-slate-100 max-h-[640px] overflow-y-auto">
                    
                    {/* Basic Row */}
                    <div className="grid grid-cols-[2fr_1.33fr] gap-3 items-center py-2.5 px-5 odd:bg-slate-50/45">
                      <div className="text-xs font-bold text-slate-800">Basic Salary</div>
                      <div>
                        <input 
                          type="number" 
                          className="h-8 text-xs border border-slate-200 rounded-lg px-3 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 text-right w-full shadow-sm transition-all"
                          value={salaryBreakup.basic}
                          onChange={e => setSalaryBreakup(prev => ({ ...prev, basic: Number(e.target.value) }))}
                        />
                      </div>
                    </div>

                    {/* Loop Rows */}
                    {[
                      { label: 'DA/VDA', key: 'vda' },
                      { label: 'HRA', key: 'hra' },
                      { label: 'Conveyance Allowance', key: 'conveyance' },
                      { label: 'Washing Allowance', key: 'washing' },
                      { label: 'Uniform Allowance', key: 'uniformAllow' },
                      { label: 'Canteen Allowance', key: 'canteenAllow' },
                      { label: 'Special Allowance', key: 'specialAllow' },
                      { label: 'Gun Allowance', key: 'gunAllow' },
                      { label: 'Ex-Serviceman Allow', key: 'exManAllow' },
                      { label: 'Training Allowance', key: 'trainingAllow' },
                      { label: 'Room Rent Allowance', key: 'roomRent' },
                      { label: 'Medical Allowance', key: 'medicalAllow' },
                      { label: 'Leave Allowance', key: 'leaveAllow' },
                      { label: 'Bonus Provision', key: 'bonus' },
                      { label: 'Gratuity Provision', key: 'gratuity' },
                      { label: 'Hardship Allowance', key: 'hardshipAllow' },
                      { label: 'NH (National Holiday)', key: 'nh' },
                      { label: 'GZH Holiday', key: 'gzhHoliday' },
                      { label: 'Other Allowance', key: 'otherAllowance' },
                      { label: 'Incentive Scheme', key: 'incentive' },
                      { label: 'Attendance Award', key: 'attendanceAward' },
                      { label: 'Good Work Award', key: 'goodWorkAward' }
                    ].map(row => {
                      const rowKey = row.key as keyof SalaryBreakupData;
                      const rowObj = salaryBreakup[rowKey] as BreakupRow;
                      return (
                        <div className="grid grid-cols-[2fr_1fr_1fr] gap-3 items-center py-2 px-4 odd:bg-slate-50/45 hover:bg-slate-100/30 transition-colors" key={row.key}>
                          <div className="text-xs font-semibold text-slate-700">{row.label}</div>
                          <div className="flex justify-center">
                            <select 
                              className="h-8 text-xs border border-slate-200 rounded-lg px-2.5 bg-white text-slate-700 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 w-24 shadow-sm transition-all"
                              value={rowObj.type}
                              onChange={e => setSalaryBreakup(prev => ({
                                ...prev,
                                [rowKey]: { ...rowObj, type: e.target.value as any }
                              }))}
                            >
                              <option value="#">#</option>
                              <option value="%">%</option>
                              <option value="Fixed">Fixed</option>
                            </select>
                          </div>
                          <div>
                            <input 
                              type="number" 
                              className="h-8 text-xs border border-slate-200 rounded-lg px-3 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 text-right w-full shadow-sm transition-all"
                              value={rowObj.value}
                              onChange={e => setSalaryBreakup(prev => ({
                                ...prev,
                                [rowKey]: { ...rowObj, value: Number(e.target.value) }
                              }))}
                            />
                          </div>
                        </div>
                      );
                    })}

                    {/* Total Sum Card */}
                    <div className="flex justify-between items-center p-4.5 bg-gradient-to-r from-amber-50/80 to-amber-100/80 text-amber-900 font-bold border-t border-amber-200 shadow-inner">
                      <span className="text-xs uppercase tracking-wider font-display">Total Gross Salary:</span>
                      <span className="text-base font-display">₹{salaryBreakup.total}</span>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3">
                    {[
                      { label: 'OT Hrs Rate', key: 'otHrsRate' },
                      { label: 'OT Rate', key: 'otRate' },
                      { label: 'Weekly off', key: 'weeklyOff' },
                      { label: 'Night Allowance', key: 'nightAllow' },
                      { label: 'CLO Allowance', key: 'cloAllow' },
                      { label: 'CL1 Allowance', key: 'cl1Allow' },
                      { label: 'CL2 Allowance', key: 'cl2Allow' }
                    ].map(row => (
                      <div className="grid grid-cols-[2fr_1.33fr] gap-3 items-center" key={row.key}>
                        <div className="text-xs font-semibold text-slate-650">{row.label}</div>
                        <input 
                          type="number" 
                          className="h-8 text-xs border border-slate-200 rounded-lg px-3 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 text-right w-full bg-white shadow-sm transition-all"
                          value={(salaryBreakup as any)[row.key]}
                          onChange={e => setSalaryBreakup(prev => ({ ...prev, [row.key]: Number(e.target.value) }))}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Deductions column */}
                <div className="bg-slate-50/40 p-6 rounded-2xl border border-slate-200/50 hover:bg-white hover:border-slate-350 hover:shadow-md transition-all duration-300 space-y-6">
                  <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white text-[11px] font-bold px-4 py-2.5 rounded-xl shadow-sm tracking-wider uppercase">
                    Applicable Settings
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-white rounded-2xl border border-slate-200/80 shadow-inner">
                    {[
                      { label: 'LWF Applicable', key: 'lwf' },
                      { label: 'Professional Tax (PT)', key: 'pt' },
                      { label: 'Uniform Deduction', key: 'uniformDeduction' },
                      { label: 'Advance Deduction', key: 'advanceDeduction' },
                      { label: 'ESI On OT', key: 'esiOnOt' },
                      { label: 'ESI On Weekly Off', key: 'esiOnWeeklyOff' },
                      { label: 'PF On OT', key: 'pfOnOt' }
                    ].map(item => (
                      <label key={item.key} className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 select-none">
                        <input 
                          type="checkbox" 
                          className="w-4.5 h-4.5 accent-amber-500 rounded-lg border-slate-350"
                          checked={(salaryBreakup as any)[item.key]}
                          onChange={e => setSalaryBreakup(prev => ({ ...prev, [item.key]: e.target.checked }))}
                        />
                        {item.label}
                      </label>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Admin Charges</label>
                      <input 
                        type="number" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all shadow-sm w-full" 
                        value={salaryBreakup.adminCharges}
                        onChange={e => setSalaryBreakup(prev => ({ ...prev, adminCharges: Number(e.target.value) }))}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">PF %</label>
                        <input 
                          type="number" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all shadow-sm w-full" 
                          value={salaryBreakup.pfPct}
                          onChange={e => setSalaryBreakup(prev => ({ ...prev, pfPct: Number(e.target.value) }))}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">PF Amount (Auto)</label>
                        <input 
                          type="number" 
                          className="h-10 text-xs bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 text-slate-500 outline-none cursor-not-allowed w-full shadow-inner" 
                          value={salaryBreakup.pfAmount}
                          readOnly 
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">ESIC %</label>
                        <input 
                          type="number" 
                          step="0.01"
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all shadow-sm w-full" 
                          value={salaryBreakup.esicPct}
                          onChange={e => setSalaryBreakup(prev => ({ ...prev, esicPct: Number(e.target.value) }))}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">ESIC Amount (Auto)</label>
                        <input 
                          type="number" 
                          className="h-10 text-xs bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 text-slate-500 outline-none cursor-not-allowed w-full shadow-inner" 
                          value={salaryBreakup.esicAmount}
                          readOnly 
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Upload Costing Sheet</label>
                      <input 
                        type="file" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all shadow-sm w-full py-2" 
                        onChange={e => setSalaryBreakup(prev => ({ ...prev, document: e.target.files?.[0]?.name || '' }))}
                      />
                      {salaryBreakup.document && (
                        <div className="text-xs text-emerald-600 font-semibold pl-1">Attached: {salaryBreakup.document}</div>
                      )}
                    </div>
                  </div>
                </div>

              </div>

              {/* Actions */}
              <div className="flex justify-center gap-3 pt-6 border-t border-slate-100">
                <button type="submit" className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs font-bold rounded-full hover:shadow-lg hover:shadow-emerald-500/25 active:scale-95 transition-all duration-205 flex items-center gap-2 cursor-pointer border border-emerald-500/10 shadow-md">
                  <Save size={14} /> Save Service
                </button>
                <button type="button" onClick={() => handleReset('salary')} className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-xs font-bold rounded-full hover:shadow-lg hover:shadow-blue-500/25 active:scale-95 transition-all duration-205 flex items-center gap-2 cursor-pointer border border-blue-500/10 shadow-md">
                  <RotateCcw size={14} /> Reset
                </button>
                <button type="button" onClick={() => handleClose('Salary Rate Break Up')} className="px-6 py-2.5 bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white text-xs font-bold rounded-full hover:shadow-lg hover:shadow-rose-500/25 active:scale-95 transition-all duration-205 flex items-center gap-2 cursor-pointer border border-rose-500/10 shadow-md">
                  <XCircle size={14} /> Close
                </button>
              </div>
            </form>
          </section>

          {/* ==========================================
              SECTION 6: BILL RATE BREAK UP
              ========================================== */}
          <section id="bill-breakup" className="bg-white rounded-3xl border border-slate-200/50 shadow-md shadow-slate-100/30 p-8 hover:shadow-xl hover:shadow-slate-100/50 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-purple-500"></div>

            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
              <div>
                <h2 className="font-display font-bold text-xl text-slate-900 tracking-tight flex items-center gap-2">
                  <Percent size={20} className="text-purple-500" /> Bill Rate Break Up
                </h2>
                <p className="text-xs text-slate-500 mt-1">Configure billing breakup items, EPF/ESIC charges and terms</p>
              </div>
            </div>

            <form onSubmit={handleSaveBillBreakup} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Country</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all shadow-sm w-full" 
                    value={billBreakup.country}
                    onChange={e => setBillBreakup(prev => ({ ...prev, country: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">State</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all shadow-sm w-full" 
                    value={billBreakup.state}
                    onChange={e => setBillBreakup(prev => ({ ...prev, state: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">District</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all shadow-sm w-full" 
                    value={billBreakup.district}
                    onChange={e => setBillBreakup(prev => ({ ...prev, district: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Branch</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all shadow-sm w-full" 
                    value={billBreakup.branch}
                    onChange={e => setBillBreakup(prev => ({ ...prev, branch: e.target.value }))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Client</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all shadow-sm w-full" 
                    value={billBreakup.client}
                    onChange={e => setBillBreakup(prev => ({ ...prev, client: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Unit</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all shadow-sm w-full" 
                    value={billBreakup.unit}
                    onChange={e => setBillBreakup(prev => ({ ...prev, unit: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Shift</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all shadow-sm w-full" 
                    value={billBreakup.shift}
                    onChange={e => setBillBreakup(prev => ({ ...prev, shift: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Service</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all shadow-sm w-full" 
                    value={billBreakup.service}
                    onChange={e => setBillBreakup(prev => ({ ...prev, service: e.target.value }))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    Nos <span className="text-rose-500">*</span>
                  </label>
                  <input 
                    type="text" 
                    className="form-input-required h-10 text-xs rounded-xl px-3.5 text-slate-700 placeholder:text-slate-400 focus:outline-none transition-all duration-200 w-full shadow-sm" 
                    placeholder="Nos of workers"
                    value={billBreakup.nos}
                    onChange={e => setBillBreakup(prev => ({ ...prev, nos: e.target.value }))}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Month Days</label>
                  <input 
                    type="number" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all shadow-sm w-full" 
                    value={billBreakup.monthDays}
                    onChange={e => setBillBreakup(prev => ({ ...prev, monthDays: Number(e.target.value) }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Service Print Name</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all shadow-sm w-full" 
                    value={billBreakup.servicePrintName}
                    onChange={e => setBillBreakup(prev => ({ ...prev, servicePrintName: e.target.value }))}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Remark</label>
                  <input 
                    type="text" 
                    className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all shadow-sm w-full" 
                    value={billBreakup.remark}
                    onChange={e => setBillBreakup(prev => ({ ...prev, remark: e.target.value }))}
                  />
                </div>
              </div>

              <div className="pl-1.5 mb-2">
                <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-705 select-none">
                  <input 
                    type="checkbox" 
                    className="w-4.5 h-4.5 accent-purple-500 rounded-lg border-slate-350"
                    checked={billBreakup.notAService} 
                    onChange={e => setBillBreakup(prev => ({ ...prev, notAService: e.target.checked }))} 
                  />
                  Not A Service
                </label>
              </div>

              {/* Two column layout */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Left Breakup */}
                <div className="border border-slate-200/80 rounded-2xl overflow-hidden bg-white shadow-sm flex flex-col">
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white text-[11px] font-bold px-5 py-3.5 tracking-wider uppercase flex justify-between shadow-sm">
                    <span className="font-display">Bill Breakup</span>
                    <span className="font-display">Billing Share</span>
                  </div>

                  <div className="divide-y divide-slate-100 max-h-[640px] overflow-y-auto">
                    
                    {/* Basic Row */}
                    <div className="grid grid-cols-[2fr_1.33fr] gap-3 items-center py-2.5 px-5 odd:bg-slate-50/45">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                        <span className="text-[10px] text-slate-400 font-mono">SrNo.</span>
                        <input 
                          type="number" 
                          className="w-12 h-7 text-center border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10 outline-none" 
                          value={billBreakup.srNo} 
                          onChange={e => setBillBreakup(prev => ({ ...prev, srNo: Number(e.target.value) }))}
                        />
                        <span>Basic billing rate</span>
                      </div>
                      <div>
                        <input 
                          type="number" 
                          className="h-8 text-xs border border-slate-200 rounded-lg px-3 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10 text-right w-full shadow-sm transition-all"
                          value={billBreakup.basic}
                          onChange={e => setBillBreakup(prev => ({ ...prev, basic: Number(e.target.value) }))}
                        />
                      </div>
                    </div>

                    {[
                      { label: 'DA/VDA', key: 'vda' },
                      { label: 'HRA', key: 'hra' },
                      { label: 'Conveyance Allowance', key: 'conveyance' },
                      { label: 'Washing Allowance', key: 'washing' },
                      { label: 'Uniform Allowance', key: 'uniformAllow' },
                      { label: 'Canteen Allowance', key: 'canteenAllow' },
                      { label: 'Special Allowance', key: 'specialAllow' },
                      { label: 'Gun Allowance', key: 'gunAllow' },
                      { label: 'Ex-Serviceman Allow', key: 'exManAllow' },
                      { label: 'Training Allowance', key: 'trainingAllow' },
                      { label: 'Room Rent Allowance', key: 'roomRent' },
                      { label: 'Medical Allowance', key: 'medicalAllow' },
                      { label: 'Leave Allowance', key: 'leaveAllow' },
                      { label: 'Bonus Cost', key: 'bonus' },
                      { label: 'Gratuity Cost', key: 'gratuity' },
                      { label: 'Hardship Allowance', key: 'hardshipAllow' },
                      { label: 'NH (National Holiday)', key: 'nh' },
                      { label: 'GZH Holiday', key: 'gzhHoliday' },
                      { label: 'Other Allowance', key: 'otherAllowance' },
                      { label: 'Incentive Cost', key: 'incentive' },
                      { label: 'Attendance Award', key: 'attendanceAward' },
                      { label: 'Good Work Award', key: 'goodWorkAward' },
                      { label: 'EPF Share', key: 'epf' },
                      { label: 'ESI Share', key: 'esi' },
                      { label: 'LWF Share', key: 'lwf' },
                      { label: 'Relieving Charges', key: 'reliverAllow' },
                      { label: 'Extra 4 Hrs Allowance', key: 'extra4hrs' },
                      { label: 'ESI on Extra 4 Hrs', key: 'esiOnExtra4hrs' },
                      { label: 'Service Charges Component', key: 'serviceCharges' }
                    ].map(row => {
                      const rowKey = row.key as keyof BillBreakupData;
                      const rowObj = billBreakup[rowKey] as BreakupRow;
                      return (
                        <div className="grid grid-cols-[2fr_1fr_1fr] gap-3 items-center py-2 px-4 odd:bg-slate-50/45 hover:bg-slate-100/30 transition-colors" key={row.key}>
                          <div className="text-xs font-semibold text-slate-700">{row.label}</div>
                          <div className="flex justify-center">
                            <select 
                              className="h-8 text-xs border border-slate-200 rounded-lg px-2.5 bg-white text-slate-700 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10 w-24 shadow-sm transition-all"
                              value={rowObj.type}
                              onChange={e => setBillBreakup(prev => ({
                                ...prev,
                                [rowKey]: { ...rowObj, type: e.target.value as any }
                              }))}
                            >
                              <option value="#">#</option>
                              <option value="%">%</option>
                              <option value="Fixed">Fixed</option>
                            </select>
                          </div>
                          <div>
                            <input 
                              type="number" 
                              className="h-8 text-xs border border-slate-200 rounded-lg px-3 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10 text-right w-full shadow-sm transition-all"
                              value={rowObj.value}
                              onChange={e => setBillBreakup(prev => ({
                                ...prev,
                                [rowKey]: { ...rowObj, value: Number(e.target.value) }
                              }))}
                            />
                          </div>
                        </div>
                      );
                    })}

                    <div className="flex justify-between items-center p-4.5 bg-gradient-to-r from-purple-50/80 to-purple-100/80 text-purple-900 font-bold border-t border-purple-200 shadow-inner">
                      <span className="text-xs uppercase tracking-wide font-display">Total Invoice Cost:</span>
                      <span className="text-base font-display">₹{billBreakup.total}</span>
                    </div>
                  </div>
                </div>

                {/* Right: Bill terms */}
                <div className="bg-slate-50/40 p-6 rounded-2xl border border-slate-200/50 hover:bg-white hover:border-slate-350 hover:shadow-md transition-all duration-300 space-y-6 flex flex-col">
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white text-[11px] font-bold px-4 py-2.5 rounded-xl shadow-sm tracking-wider uppercase">
                    Bill Terms Grid
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm space-y-4 text-xs">
                    <div className="grid grid-cols-[1.5fr_1fr_1fr] gap-3 pb-2.5 border-b border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      <div>Rule Label</div>
                      <div className="text-right">Basic Share</div>
                      <div className="text-right">Gross Share</div>
                    </div>

                    <div className="grid grid-cols-[1.5fr_1fr_1fr] gap-3 items-center py-2 border-b border-slate-100 font-semibold">
                      <div className="flex items-center gap-1.5">
                        <span className="text-slate-650">EPF %</span>
                        <input 
                          type="number" 
                          className="w-14 h-7 text-center border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10 outline-none shadow-sm transition-all" 
                          value={billBreakup.epfPct}
                          onChange={e => setBillBreakup(prev => ({ ...prev, epfPct: Number(e.target.value) }))}
                        />
                      </div>
                      <div className="text-right text-slate-800">₹{billBreakup.epfBasic}</div>
                      <div className="text-right text-slate-800">₹{billBreakup.epfGross}</div>
                    </div>

                    <div className="grid grid-cols-[1.5fr_1fr_1fr] gap-3 items-center py-2 border-b border-slate-100 font-semibold">
                      <div className="flex items-center gap-1.5">
                        <span className="text-slate-650">ESI %</span>
                        <input 
                          type="number" 
                          step="0.01"
                          className="w-14 h-7 text-center border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10 outline-none shadow-sm transition-all" 
                          value={billBreakup.esiPct}
                          onChange={e => setBillBreakup(prev => ({ ...prev, esiPct: Number(e.target.value) }))}
                        />
                      </div>
                      <div className="text-right text-slate-800">₹{billBreakup.esiBasic}</div>
                      <div className="text-right text-slate-800">₹{billBreakup.esiGross}</div>
                    </div>

                    <div className="grid grid-cols-[1.5fr_1fr_1fr] gap-3 items-center py-2 border-b border-slate-100 font-semibold">
                      <div className="flex items-center gap-1.5">
                        <span className="text-slate-650">Holi %</span>
                        <input 
                          type="number" 
                          className="w-14 h-7 text-center border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10 outline-none shadow-sm transition-all" 
                          value={billBreakup.holidayPct}
                          onChange={e => setBillBreakup(prev => ({ ...prev, holidayPct: Number(e.target.value) }))}
                        />
                      </div>
                      <div className="text-right text-slate-800">₹{billBreakup.holidayBasic}</div>
                      <div className="text-right text-slate-800">₹{billBreakup.holidayGross}</div>
                    </div>

                    <div className="grid grid-cols-[1.5fr_1fr_1fr] gap-3 items-center py-2 border-b border-slate-100 font-semibold">
                      <div className="flex items-center gap-1.5">
                        <span className="text-slate-650">Bon %</span>
                        <input 
                          type="number" 
                          step="0.01"
                          className="w-14 h-7 text-center border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10 outline-none shadow-sm transition-all" 
                          value={billBreakup.bonusPct}
                          onChange={e => setBillBreakup(prev => ({ ...prev, bonusPct: Number(e.target.value) }))}
                        />
                      </div>
                      <div className="text-right text-slate-800">₹{billBreakup.bonusBasic}</div>
                      <div className="text-right text-slate-400 font-mono">—</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Service Charges %</label>
                        <input 
                          type="number" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all shadow-sm w-full" 
                          value={billBreakup.serviceChargesPct}
                          onChange={e => setBillBreakup(prev => ({ ...prev, serviceChargesPct: Number(e.target.value) }))}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Service Charge / Day</label>
                        <input 
                          type="number" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all shadow-sm w-full" 
                          value={billBreakup.serviceChargePerDay}
                          onChange={e => setBillBreakup(prev => ({ ...prev, serviceChargePerDay: Number(e.target.value) }))}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Relieving Charges %</label>
                        <input 
                          type="number" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all shadow-sm w-full" 
                          value={billBreakup.relievingChargesPct}
                          onChange={e => setBillBreakup(prev => ({ ...prev, relievingChargesPct: Number(e.target.value) }))}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">LWF Charge</label>
                        <input 
                          type="number" 
                          className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all shadow-sm w-full" 
                          value={billBreakup.lwfVal}
                          onChange={e => setBillBreakup(prev => ({ ...prev, lwfVal: Number(e.target.value) }))}
                        />
                      </div>
                    </div>

                    <div className="flex gap-6 h-10 items-center pl-4 bg-white rounded-2xl border border-slate-200 shadow-inner">
                      <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 select-none">
                        <input 
                          type="checkbox" 
                          className="w-4.5 h-4.5 accent-purple-500 rounded-lg border-slate-350"
                          checked={billBreakup.isHideAttendance}
                          onChange={e => setBillBreakup(prev => ({ ...prev, isHideAttendance: e.target.checked }))}
                        />
                        Hide Attendance
                      </label>
                      <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 select-none">
                        <input 
                          type="checkbox" 
                          className="w-4.5 h-4.5 accent-purple-500 rounded-lg border-slate-350"
                          checked={billBreakup.isHideRate}
                          onChange={e => setBillBreakup(prev => ({ ...prev, isHideRate: e.target.checked }))}
                        />
                        Hide Rate
                      </label>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Upload Agreement Document</label>
                      <input 
                        type="file" 
                        className="h-10 text-xs bg-white border border-slate-200 rounded-xl px-3.5 text-slate-700 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all shadow-sm w-full py-2" 
                        onChange={e => setBillBreakup(prev => ({ ...prev, document: e.target.files?.[0]?.name || '' }))}
                      />
                      {billBreakup.document && (
                        <div className="text-xs text-emerald-600 font-semibold pl-1">Attached: {billBreakup.document}</div>
                      )}
                    </div>
                  </div>
                </div>

              </div>

              {/* Actions */}
              <div className="flex justify-center gap-3 pt-6 border-t border-slate-100">
                <button type="submit" className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs font-bold rounded-full hover:shadow-lg hover:shadow-emerald-500/25 active:scale-95 transition-all duration-205 flex items-center gap-2 cursor-pointer border border-emerald-500/10 shadow-md">
                  <Save size={14} /> Save Service
                </button>
                <button type="button" onClick={() => handleReset('bill')} className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-xs font-bold rounded-full hover:shadow-lg hover:shadow-blue-500/25 active:scale-95 transition-all duration-205 flex items-center gap-2 cursor-pointer border border-blue-500/10 shadow-md">
                  <RotateCcw size={14} /> Reset
                </button>
                <button type="button" onClick={() => handleClose('Bill Rate Break Up')} className="px-6 py-2.5 bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white text-xs font-bold rounded-full hover:shadow-lg hover:shadow-rose-500/25 active:scale-95 transition-all duration-205 flex items-center gap-2 cursor-pointer border border-rose-500/10 shadow-md">
                  <XCircle size={14} /> Close
                </button>
              </div>
            </form>
          </section>

        </div>
      </main>
    </div>
  );
}
