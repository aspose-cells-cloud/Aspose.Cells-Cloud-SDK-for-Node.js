// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * DataFillValue
 *
 * Represents that the data is populated with the specified value.
 */
export interface DataFillValueInit {
  /** Represents default bool value. */
  defaultBoolean?: boolean;
  /** Represents default string value. */
  defaultString?: string;
  /** Represents default number value. */
  defaultNumber?: number;
  /** Represents default double value. */
  defaultDouble?: number;
  /** Represents default date value. */
  defaultDate?: string;
}

export default class DataFillValue extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    defaultBoolean: 'DefaultBoolean',
    defaultString: 'DefaultString',
    defaultNumber: 'DefaultNumber',
    defaultDouble: 'DefaultDouble',
    defaultDate: 'DefaultDate',
  };
  declare defaultBoolean?: boolean;
  declare defaultString?: string;
  declare defaultNumber?: number;
  declare defaultDouble?: number;
  declare defaultDate?: string;

  constructor(init: DataFillValueInit = {}) {
    super();
    this.defaultBoolean = init.defaultBoolean;
    this.defaultString = init.defaultString;
    this.defaultNumber = init.defaultNumber;
    this.defaultDouble = init.defaultDouble;
    this.defaultDate = init.defaultDate;
  }
}
