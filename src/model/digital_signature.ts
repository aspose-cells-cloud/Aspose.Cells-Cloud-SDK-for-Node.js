// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * DigitalSignature
 *
 * Signature in file.
 */
export interface DigitalSignatureInit {
  /** The purpose to signature. */
  comments?: string;
  /** The time when the document was signed. */
  signTime?: string;
  /** Specifies a GUID which can be cross-referenced with the GUID of the signature line stored in the document content. Default value is Empty (all zeroes) Guid. */
  id?: string;
  /** Specifies the text of actual signature in the digital signature. Default value is Empty. */
  password?: string;
  /** Specifies an image for the digital signature. Default value is null. */
  image?: Array<number>;
  /** Specifies the class ID of the signature provider. Default value is Empty (all zeroes) Guid. */
  providerId?: string;
  /** If this digital signature is valid and the document has not been tampered with, this value will be true. */
  isValid?: boolean;
  /** XAdES type. Default value is None(XAdES is off). */
  xAdESType?: string;
}

export default class DigitalSignature extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    comments: 'Comments',
    signTime: 'SignTime',
    id: 'Id',
    password: 'Password',
    image: 'Image',
    providerId: 'ProviderId',
    isValid: 'IsValid',
    xAdESType: 'XAdESType',
  };
  declare comments?: string;
  declare signTime?: string;
  declare id?: string;
  declare password?: string;
  declare image?: Array<number>;
  declare providerId?: string;
  declare isValid?: boolean;
  declare xAdESType?: string;

  constructor(init: DigitalSignatureInit = {}) {
    super();
    this.comments = init.comments;
    this.signTime = init.signTime;
    this.id = init.id;
    this.password = init.password;
    this.image = init.image;
    this.providerId = init.providerId;
    this.isValid = init.isValid;
    this.xAdESType = init.xAdESType;
  }
}
