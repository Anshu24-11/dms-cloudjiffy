import * as ejs from 'ejs';
import * as path from 'path';

const TEMPLATES_DIR = path.join(__dirname, 'mail', 'templates');

export const renderTemplate = (
  templateName: string,
  data: Record<string, unknown>,
): Promise<string> => {
  const filePath = path.join(TEMPLATES_DIR, `${templateName}.ejs`);
  return ejs.renderFile(filePath, data);
};
