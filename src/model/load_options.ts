// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * LoadOptions
 *
 * Represents the options of loading the file.
 */
export interface LoadOptionsInit {
  /** This class has a public property named "ConvertNumericData" of type string that can be read from and written to. */
  convertNumericData?: string;
  /** Gets and sets the interrupt monitor. */
  interruptMonitor?: string;
  /** Gets or sets the user interface language of the Workbook version based on CountryCode that has saved the file. */
  languageCode?: string;
  loadDataOptions?: string;
  /** Gets the load format. */
  loadFormat?: string;
  onlyLoadDocumentProperties?: string;
  /** Indicates whether parsing the formula when reading the file. */
  parsingFormulaOnOpen?: string;
  /** Gets and set the password of the workbook. */
  password?: string;
  /** Gets or sets the system regional settings based on CountryCode at the time the file was loaded. */
  region?: string;
  /** Sets the default standard font name */
  standardFont?: string;
  /** Sets the default standard font size. */
  standardFontSize?: number;
}

export default class LoadOptions extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    convertNumericData: 'ConvertNumericData',
    interruptMonitor: 'InterruptMonitor',
    languageCode: 'LanguageCode',
    loadDataOptions: 'LoadDataOptions',
    loadFormat: 'LoadFormat',
    onlyLoadDocumentProperties: 'OnlyLoadDocumentProperties',
    parsingFormulaOnOpen: 'ParsingFormulaOnOpen',
    password: 'Password',
    region: 'Region',
    standardFont: 'StandardFont',
    standardFontSize: 'StandardFontSize',
  };
  declare convertNumericData?: string;
  declare interruptMonitor?: string;
  declare languageCode?: string;
  declare loadDataOptions?: string;
  declare loadFormat?: string;
  declare onlyLoadDocumentProperties?: string;
  declare parsingFormulaOnOpen?: string;
  declare password?: string;
  declare region?: string;
  declare standardFont?: string;
  declare standardFontSize?: number;

  constructor(init: LoadOptionsInit = {}) {
    super();
    this.convertNumericData = init.convertNumericData;
    this.interruptMonitor = init.interruptMonitor;
    this.languageCode = init.languageCode;
    this.loadDataOptions = init.loadDataOptions;
    this.loadFormat = init.loadFormat;
    this.onlyLoadDocumentProperties = init.onlyLoadDocumentProperties;
    this.parsingFormulaOnOpen = init.parsingFormulaOnOpen;
    this.password = init.password;
    this.region = init.region;
    this.standardFont = init.standardFont;
    this.standardFontSize = init.standardFontSize;
  }
}
