// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type Link from './link.js';

/**
 * OleObject
 *
 * Represents an OleObject in a worksheet.
 */
export interface OleObjectInit extends ShapeInit {
  /** True if the specified object is displayed as an icon and the image will not be auto changed. */
  displayAsIcon?: boolean;
  /** Gets and sets the file type of the embedded ole object data */
  fileFormatType?: string;
  /** Gets or sets the path and name of the source file for the linked image. */
  imageSourceFullName?: string;
  /** True indicates that the size of the ole object will be auto changed as the size of snapshot of the embedded content when the ole object is activated. */
  isAutoSize?: boolean;
  /** Returns true if the OleObject links to the file. */
  isLink?: boolean;
  /** Gets or sets the ProgID of the OLE object. */
  progID?: string;
  /** Returns the source full name of the source file for the linked OLE object. */
  sourceFullName?: string;
  link?: Link;
}

export default class OleObject extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    displayAsIcon: 'DisplayAsIcon',
    fileFormatType: 'FileFormatType',
    imageSourceFullName: 'ImageSourceFullName',
    isAutoSize: 'IsAutoSize',
    isLink: 'IsLink',
    progID: 'ProgID',
    sourceFullName: 'SourceFullName',
    link: 'link',
  };
  declare displayAsIcon?: boolean;
  declare fileFormatType?: string;
  declare imageSourceFullName?: string;
  declare isAutoSize?: boolean;
  declare isLink?: boolean;
  declare progID?: string;
  declare sourceFullName?: string;
  declare link?: Link;

  constructor(init: OleObjectInit = {}) {
    super(init);
    this.displayAsIcon = init.displayAsIcon;
    this.fileFormatType = init.fileFormatType;
    this.imageSourceFullName = init.imageSourceFullName;
    this.isAutoSize = init.isAutoSize;
    this.isLink = init.isLink;
    this.progID = init.progID;
    this.sourceFullName = init.sourceFullName;
    this.link = init.link;
  }
}
