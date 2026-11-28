// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type ScopeItem from './scope_item.js';

/**
 * ScopeOptions
 *
 * Specifies the range of cells within the worksheet where the spreadsheet operations will be performed. This parameter allows users to define the exact area to be processed, ensuring that operations are applied only to the designated cells.
 */
export interface ScopeOptionsInit {
  /** ScopeOptionsType is a type that represents options or settings that are specific to a particular scope. */
  scope?: string;
  /** Specifies the designated work area within the worksheet where operations are to be performed. */
  scopeItems?: Array<ScopeItem>;
}

export default class ScopeOptions extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    scope: 'Scope',
    scopeItems: 'ScopeItems',
  };
  declare scope?: string;
  declare scopeItems?: Array<ScopeItem>;

  constructor(init: ScopeOptionsInit = {}) {
    super();
    this.scope = init.scope;
    this.scopeItems = init.scopeItems;
  }
}
