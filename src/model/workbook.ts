// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Link from './link.js';
import type LinkElement from './link_element.js';

/**
 * Workbook
 *
 * Represents a root object to create an Excel spreadsheet.
 */
export interface WorkbookInit {
  /** Gets and sets the current file name. */
  fileName?: string;
  /** A property of type List Link named Links is specified to be serialized as an XmlElement with the tag "link". */
  links?: Array<Link>;
  /** Gets the collection in the spreadsheet. */
  worksheets?: LinkElement;
  /** Gets or sets the default object of the workbook. */
  defaultStyle?: LinkElement;
  documentProperties?: LinkElement;
  names?: LinkElement;
  /** Represents the workbook settings. */
  settings?: LinkElement;
  isWriteProtected?: string;
  isProtected?: string;
  isEncryption?: string;
  password?: string;
}

export default class Workbook extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    fileName: 'FileName',
    links: 'Links',
    worksheets: 'Worksheets',
    defaultStyle: 'DefaultStyle',
    documentProperties: 'DocumentProperties',
    names: 'Names',
    settings: 'Settings',
    isWriteProtected: 'IsWriteProtected',
    isProtected: 'IsProtected',
    isEncryption: 'IsEncryption',
    password: 'Password',
  };
  declare fileName?: string;
  declare links?: Array<Link>;
  declare worksheets?: LinkElement;
  declare defaultStyle?: LinkElement;
  declare documentProperties?: LinkElement;
  declare names?: LinkElement;
  declare settings?: LinkElement;
  declare isWriteProtected?: string;
  declare isProtected?: string;
  declare isEncryption?: string;
  declare password?: string;

  constructor(init: WorkbookInit = {}) {
    super();
    this.fileName = init.fileName;
    this.links = init.links;
    this.worksheets = init.worksheets;
    this.defaultStyle = init.defaultStyle;
    this.documentProperties = init.documentProperties;
    this.names = init.names;
    this.settings = init.settings;
    this.isWriteProtected = init.isWriteProtected;
    this.isProtected = init.isProtected;
    this.isEncryption = init.isEncryption;
    this.password = init.password;
  }
}
