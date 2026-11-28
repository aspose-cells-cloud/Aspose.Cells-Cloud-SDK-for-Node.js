// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type ConditionalFormattingIcon from './conditional_formatting_icon.js';
import type ConditionalFormattingValue from './conditional_formatting_value.js';

/**
 * IconSet
 *
 * Describe the IconSet conditional formatting rule. This conditional formatting rule applies icons to cells according to their values.
 */
export interface IconSetInit {
  /** Get the from the collection */
  cfIcons?: Array<ConditionalFormattingIcon>;
  /** Get the CFValueObjects instance. */
  cfvos?: Array<ConditionalFormattingValue>;
  /** Indicates whether the icon set is custom. Default value is false. */
  isCustom?: boolean;
  /** Get or set the flag indicating whether to reverses the default order of the icons in this icon set. Default value is false. */
  reverse?: boolean;
  /** Get or set the flag indicating whether to show the values of the cells on which this icon set is applied. Default value is true. */
  showValue?: boolean;
  /** Get or Set the icon set type to display. Setting the type will auto check if the current Cfvos's count is accord with the new type. If not accord, old Cfvos will be cleaned and default Cfvos will be added. */
  iconSetType?: string;
}

export default class IconSet extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    cfIcons: 'CfIcons',
    cfvos: 'Cfvos',
    isCustom: 'IsCustom',
    reverse: 'Reverse',
    showValue: 'ShowValue',
    iconSetType: 'IconSetType',
  };
  declare cfIcons?: Array<ConditionalFormattingIcon>;
  declare cfvos?: Array<ConditionalFormattingValue>;
  declare isCustom?: boolean;
  declare reverse?: boolean;
  declare showValue?: boolean;
  declare iconSetType?: string;

  constructor(init: IconSetInit = {}) {
    super();
    this.cfIcons = init.cfIcons;
    this.cfvos = init.cfvos;
    this.isCustom = init.isCustom;
    this.reverse = init.reverse;
    this.showValue = init.showValue;
    this.iconSetType = init.iconSetType;
  }
}
