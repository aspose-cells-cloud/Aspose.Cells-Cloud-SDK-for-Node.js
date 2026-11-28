// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type FormulaSettings from './formula_settings.js';
import type GlobalizationSettings from './globalization_settings.js';
import type WriteProtection from './write_protection.js';

/**
 * WorkbookSettings
 *
 * Represents all settings of the workbook.
 */
export interface WorkbookSettingsInit {
  /** Specifies a boolean value that indicates the application automatically compressed pictures in the workbook. */
  autoCompressPictures?: boolean;
  /** Indicates whether the file is mark for auto-recovery. */
  autoRecover?: boolean;
  /** Specifies the incremental public release of the application. */
  buildVersion?: string;
  /** It specifies whether to calculate formulas manually, automatically or automatically except for multiple table operations. */
  calcMode?: string;
  /** Specifies the version of the calculation engine used to calculate values in the workbook. */
  calculationId?: string;
  /** Indicates whether check comptiliblity when saving workbook. Remarks: The default value is true. */
  checkComptiliblity?: boolean;
  /** Whether check restriction of excel file when user modify cells related objects. For example, excel does not allow inputting string value longer than 32K. When you input a value longer than 32K such as by Cell.PutValue(string), if this property is true, you will get an Exception. If this property is false, we will accept your input string value as the cell's value so that later you can output the complete string value for other file formats such as CSV. However, if you have set such kind of value that is invalid for excel file format, you should not save the workbook as excel file format later. Otherwise there may be unexpected error for the generated excel file. */
  checkExcelRestriction?: boolean;
  /** indicates whether the application last saved the workbook file after a crash. */
  crashSave?: boolean;
  /** Whether creates calculated formulas chain. Default is false. */
  createCalcChain?: boolean;
  /** indicates whether the application last opened the workbook for data recovery. */
  dataExtractLoad?: boolean;
  /** Gets or sets a value which represents if the workbook uses the 1904 date system. */
  date1904?: boolean;
  /** Indicates whether and how to show objects in the workbook. */
  displayDrawingObjects?: string;
  /** Enable macros; */
  enableMacros?: boolean;
  /** Gets or sets the first visible worksheet tab. */
  firstVisibleTab?: number;
  /** Gets and sets whether hide the field list for the PivotTable. */
  hidePivotFieldList?: boolean;
  /** Indicates whether encrypting the workbook with default password if Structure and Windows of the workbook are locked. */
  isDefaultEncrypted?: boolean;
  /** Indicates whether this workbook is hidden. */
  isHidden?: boolean;
  /** Gets or sets a value indicating whether the generated spreadsheet will contain a horizontal scroll bar. */
  isHScrollBarVisible?: boolean;
  /** Represents whether the generated spreadsheet will be opened Minimized. */
  isMinimized?: boolean;
  /** Gets or sets a value indicating whether the generated spreadsheet will contain a vertical scroll bar. */
  isVScrollBarVisible?: boolean;
  /** Indicates whether enable iterative calculation to resolve circular references. */
  iteration?: boolean;
  /** Gets or sets the user interface language of the Workbook version based on CountryCode that has saved the file. */
  languageCode?: string;
  /** Returns or sets the maximum number of change to resolve a circular reference. */
  maxChange?: number;
  /** Returns or sets the maximum number of iterations to resolve a circular reference. */
  maxIteration?: number;
  /** Gets or sets the memory usage options. The new option will be taken as the default option for newly created worksheets but does not take effect for existing worksheets. */
  memorySetting?: string;
  /** Gets or sets the decimal separator for formatting/parsing numeric values. Default is the decimal separator of current Region. */
  numberDecimalSeparator?: string;
  /** Gets or sets the character that separates groups of digits to the left of the decimal in numeric values. Default is the group separator of current Region. */
  numberGroupSeparator?: string;
  /** Indicates whether parsing the formula when reading the file. */
  parsingFormulaOnOpen?: boolean;
  /** True if calculations in this workbook will be done using only the precision of the numbers as they're displayed */
  precisionAsDisplayed?: boolean;
  /** Indicates whether to recalculate before saving the document. */
  recalculateBeforeSave?: boolean;
  /** Indicates whether re-calculate all formulas on opening file. */
  reCalculateOnOpen?: boolean;
  /** Indicates if the Read Only Recommended option is selected. */
  recommendReadOnly?: boolean;
  /** Gets or sets the regional settings for workbook. */
  region?: string;
  /** True if personal information can be removed from the specified workbook. */
  removePersonalInformation?: boolean;
  /** Indicates whether the application last opened the workbook in safe or repair mode. */
  repairLoad?: boolean;
  /** Gets or sets a value that indicates whether the Workbook is shared. */
  shared?: boolean;
  /** Width of worksheet tab bar (in 1/1000 of window width). */
  sheetTabBarWidth?: number;
  /** Get or sets a value whether the Workbook tabs are displayed. */
  showTabs?: boolean;
  /** Indicates whether update adjacent cells' border. */
  updateAdjacentCellsBorder?: boolean;
  /** Gets and sets how updates external links when the workbook is opened. */
  updateLinksType?: string;
  /** The height of the window, in unit of point. */
  windowHeight?: number;
  /** The distance from the left edge of the client area to the left edge of the window, in unit of point. */
  windowLeft?: number;
  /** The distance from the top edge of the client area to the top edge of the window, in unit of point. */
  windowTop?: number;
  /** The width of the window, in unit of point. */
  windowWidth?: number;
  /** Gets and sets the author of the file. */
  author?: string;
  /** Indicates whether checking custom number format when setting Style.Custom. */
  checkCustomNumberFormat?: boolean;
  /** Gets the protection type of the workbook. */
  protectionType?: string;
  /** Gets and sets the globalization settings. */
  globalizationSettings?: GlobalizationSettings;
  /** Represents Workbook file encryption password. */
  password?: string;
  /** Provides access to the workbook write protection options. */
  writeProtection?: WriteProtection;
  /** Gets a value that indicates whether a password is required to open this workbook. */
  isEncrypted?: boolean;
  /** Gets a value that indicates whether the structure or window of the Workbook is protected. */
  isProtected?: boolean;
  /** Gets the max row index, zero-based. */
  maxRow?: number;
  /** Gets the max column index, zero-based. */
  maxColumn?: number;
  /** Gets and sets the number of significant digits. The default value is . */
  significantDigits?: number;
  /** Indicates whether check compatibility with earlier versions when saving workbook. */
  checkCompatibility?: boolean;
  /** Gets and sets the default print paper size. */
  paperSize?: string;
  /** Gets and sets the max row number of shared formula. */
  maxRowsOfSharedFormula?: number;
  /** Specifies the OOXML version for the output document. The default value is Ecma376_2006. */
  compliance?: string;
  /** Indicates whether setting property when entering the string value(which starts with single quote mark ) to the cell */
  quotePrefixToStyle?: boolean;
  /** Gets the settings for formula-related features. */
  formulaSettings?: FormulaSettings;
  /** Fully calculates every time when a calculation is triggered. */
  forceFullCalculate?: boolean;
}

export default class WorkbookSettings extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    autoCompressPictures: 'AutoCompressPictures',
    autoRecover: 'AutoRecover',
    buildVersion: 'BuildVersion',
    calcMode: 'CalcMode',
    calculationId: 'CalculationId',
    checkComptiliblity: 'CheckComptiliblity',
    checkExcelRestriction: 'CheckExcelRestriction',
    crashSave: 'CrashSave',
    createCalcChain: 'CreateCalcChain',
    dataExtractLoad: 'DataExtractLoad',
    date1904: 'Date1904',
    displayDrawingObjects: 'DisplayDrawingObjects',
    enableMacros: 'EnableMacros',
    firstVisibleTab: 'FirstVisibleTab',
    hidePivotFieldList: 'HidePivotFieldList',
    isDefaultEncrypted: 'IsDefaultEncrypted',
    isHidden: 'IsHidden',
    isHScrollBarVisible: 'IsHScrollBarVisible',
    isMinimized: 'IsMinimized',
    isVScrollBarVisible: 'IsVScrollBarVisible',
    iteration: 'Iteration',
    languageCode: 'LanguageCode',
    maxChange: 'MaxChange',
    maxIteration: 'MaxIteration',
    memorySetting: 'MemorySetting',
    numberDecimalSeparator: 'NumberDecimalSeparator',
    numberGroupSeparator: 'NumberGroupSeparator',
    parsingFormulaOnOpen: 'ParsingFormulaOnOpen',
    precisionAsDisplayed: 'PrecisionAsDisplayed',
    recalculateBeforeSave: 'RecalculateBeforeSave',
    reCalculateOnOpen: 'ReCalculateOnOpen',
    recommendReadOnly: 'RecommendReadOnly',
    region: 'Region',
    removePersonalInformation: 'RemovePersonalInformation',
    repairLoad: 'RepairLoad',
    shared: 'Shared',
    sheetTabBarWidth: 'SheetTabBarWidth',
    showTabs: 'ShowTabs',
    updateAdjacentCellsBorder: 'UpdateAdjacentCellsBorder',
    updateLinksType: 'UpdateLinksType',
    windowHeight: 'WindowHeight',
    windowLeft: 'WindowLeft',
    windowTop: 'WindowTop',
    windowWidth: 'WindowWidth',
    author: 'Author',
    checkCustomNumberFormat: 'CheckCustomNumberFormat',
    protectionType: 'ProtectionType',
    globalizationSettings: 'GlobalizationSettings',
    password: 'Password',
    writeProtection: 'WriteProtection',
    isEncrypted: 'IsEncrypted',
    isProtected: 'IsProtected',
    maxRow: 'MaxRow',
    maxColumn: 'MaxColumn',
    significantDigits: 'SignificantDigits',
    checkCompatibility: 'CheckCompatibility',
    paperSize: 'PaperSize',
    maxRowsOfSharedFormula: 'MaxRowsOfSharedFormula',
    compliance: 'Compliance',
    quotePrefixToStyle: 'QuotePrefixToStyle',
    formulaSettings: 'FormulaSettings',
    forceFullCalculate: 'ForceFullCalculate',
  };
  declare autoCompressPictures?: boolean;
  declare autoRecover?: boolean;
  declare buildVersion?: string;
  declare calcMode?: string;
  declare calculationId?: string;
  declare checkComptiliblity?: boolean;
  declare checkExcelRestriction?: boolean;
  declare crashSave?: boolean;
  declare createCalcChain?: boolean;
  declare dataExtractLoad?: boolean;
  declare date1904?: boolean;
  declare displayDrawingObjects?: string;
  declare enableMacros?: boolean;
  declare firstVisibleTab?: number;
  declare hidePivotFieldList?: boolean;
  declare isDefaultEncrypted?: boolean;
  declare isHidden?: boolean;
  declare isHScrollBarVisible?: boolean;
  declare isMinimized?: boolean;
  declare isVScrollBarVisible?: boolean;
  declare iteration?: boolean;
  declare languageCode?: string;
  declare maxChange?: number;
  declare maxIteration?: number;
  declare memorySetting?: string;
  declare numberDecimalSeparator?: string;
  declare numberGroupSeparator?: string;
  declare parsingFormulaOnOpen?: boolean;
  declare precisionAsDisplayed?: boolean;
  declare recalculateBeforeSave?: boolean;
  declare reCalculateOnOpen?: boolean;
  declare recommendReadOnly?: boolean;
  declare region?: string;
  declare removePersonalInformation?: boolean;
  declare repairLoad?: boolean;
  declare shared?: boolean;
  declare sheetTabBarWidth?: number;
  declare showTabs?: boolean;
  declare updateAdjacentCellsBorder?: boolean;
  declare updateLinksType?: string;
  declare windowHeight?: number;
  declare windowLeft?: number;
  declare windowTop?: number;
  declare windowWidth?: number;
  declare author?: string;
  declare checkCustomNumberFormat?: boolean;
  declare protectionType?: string;
  declare globalizationSettings?: GlobalizationSettings;
  declare password?: string;
  declare writeProtection?: WriteProtection;
  declare isEncrypted?: boolean;
  declare isProtected?: boolean;
  declare maxRow?: number;
  declare maxColumn?: number;
  declare significantDigits?: number;
  declare checkCompatibility?: boolean;
  declare paperSize?: string;
  declare maxRowsOfSharedFormula?: number;
  declare compliance?: string;
  declare quotePrefixToStyle?: boolean;
  declare formulaSettings?: FormulaSettings;
  declare forceFullCalculate?: boolean;

  constructor(init: WorkbookSettingsInit = {}) {
    super();
    this.autoCompressPictures = init.autoCompressPictures;
    this.autoRecover = init.autoRecover;
    this.buildVersion = init.buildVersion;
    this.calcMode = init.calcMode;
    this.calculationId = init.calculationId;
    this.checkComptiliblity = init.checkComptiliblity;
    this.checkExcelRestriction = init.checkExcelRestriction;
    this.crashSave = init.crashSave;
    this.createCalcChain = init.createCalcChain;
    this.dataExtractLoad = init.dataExtractLoad;
    this.date1904 = init.date1904;
    this.displayDrawingObjects = init.displayDrawingObjects;
    this.enableMacros = init.enableMacros;
    this.firstVisibleTab = init.firstVisibleTab;
    this.hidePivotFieldList = init.hidePivotFieldList;
    this.isDefaultEncrypted = init.isDefaultEncrypted;
    this.isHidden = init.isHidden;
    this.isHScrollBarVisible = init.isHScrollBarVisible;
    this.isMinimized = init.isMinimized;
    this.isVScrollBarVisible = init.isVScrollBarVisible;
    this.iteration = init.iteration;
    this.languageCode = init.languageCode;
    this.maxChange = init.maxChange;
    this.maxIteration = init.maxIteration;
    this.memorySetting = init.memorySetting;
    this.numberDecimalSeparator = init.numberDecimalSeparator;
    this.numberGroupSeparator = init.numberGroupSeparator;
    this.parsingFormulaOnOpen = init.parsingFormulaOnOpen;
    this.precisionAsDisplayed = init.precisionAsDisplayed;
    this.recalculateBeforeSave = init.recalculateBeforeSave;
    this.reCalculateOnOpen = init.reCalculateOnOpen;
    this.recommendReadOnly = init.recommendReadOnly;
    this.region = init.region;
    this.removePersonalInformation = init.removePersonalInformation;
    this.repairLoad = init.repairLoad;
    this.shared = init.shared;
    this.sheetTabBarWidth = init.sheetTabBarWidth;
    this.showTabs = init.showTabs;
    this.updateAdjacentCellsBorder = init.updateAdjacentCellsBorder;
    this.updateLinksType = init.updateLinksType;
    this.windowHeight = init.windowHeight;
    this.windowLeft = init.windowLeft;
    this.windowTop = init.windowTop;
    this.windowWidth = init.windowWidth;
    this.author = init.author;
    this.checkCustomNumberFormat = init.checkCustomNumberFormat;
    this.protectionType = init.protectionType;
    this.globalizationSettings = init.globalizationSettings;
    this.password = init.password;
    this.writeProtection = init.writeProtection;
    this.isEncrypted = init.isEncrypted;
    this.isProtected = init.isProtected;
    this.maxRow = init.maxRow;
    this.maxColumn = init.maxColumn;
    this.significantDigits = init.significantDigits;
    this.checkCompatibility = init.checkCompatibility;
    this.paperSize = init.paperSize;
    this.maxRowsOfSharedFormula = init.maxRowsOfSharedFormula;
    this.compliance = init.compliance;
    this.quotePrefixToStyle = init.quotePrefixToStyle;
    this.formulaSettings = init.formulaSettings;
    this.forceFullCalculate = init.forceFullCalculate;
  }
}
