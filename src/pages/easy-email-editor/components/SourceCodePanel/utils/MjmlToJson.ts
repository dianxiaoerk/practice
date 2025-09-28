import { parseXMLtoBlock } from './parseXMLtoBlock';

export function MjmlToJson(mjml: string) {
  try {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(mjml, 'text/xml');
    const parseError = xmlDoc.querySelector('parsererror');
    if (parseError) {
      throw new Error('Invalid MJML');
    }
    return parseXMLtoBlock(xmlDoc.documentElement);
  } catch {
    throw new Error('Invalid MJML');
  }
}
