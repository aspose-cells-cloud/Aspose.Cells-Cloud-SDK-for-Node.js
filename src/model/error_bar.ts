// Generated from aspose.cells.cloud.specification.json - do not edit.
import Line, { LineInit } from './line.js';
import type Link from './link.js';

/**
 * ErrorBar
 *
 * Represents error bar of data series.
 */
export interface ErrorBarInit extends LineInit {
  /** A property named "Link" of type "Link" that can be accessed and modified. */
  link?: Link;
  /** Represents amount of error bar. The amount must be greater than or equal to zero. */
  amount?: number;
  /** Represents error bar display type. */
  displayType?: string;
  /** Represents negative error amount when error bar type is Custom. */
  minusValue?: string;
  /** Represents positive error amount when error bar type is Custom. */
  plusValue?: string;
  /** Indicates if formatting error bars with a T-top. */
  showMarkerTTop?: boolean;
  /** Represents error bar amount type. */
  type?: string;
}

export default class ErrorBar extends Line {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    link: 'Link',
    amount: 'Amount',
    displayType: 'DisplayType',
    minusValue: 'MinusValue',
    plusValue: 'PlusValue',
    showMarkerTTop: 'ShowMarkerTTop',
    type: 'Type',
  };
  declare link?: Link;
  declare amount?: number;
  declare displayType?: string;
  declare minusValue?: string;
  declare plusValue?: string;
  declare showMarkerTTop?: boolean;
  declare type?: string;

  constructor(init: ErrorBarInit = {}) {
    super(init);
    this.link = init.link;
    this.amount = init.amount;
    this.displayType = init.displayType;
    this.minusValue = init.minusValue;
    this.plusValue = init.plusValue;
    this.showMarkerTTop = init.showMarkerTTop;
    this.type = init.type;
  }
}
