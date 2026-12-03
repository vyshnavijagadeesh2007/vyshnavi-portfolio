import {
  ABOUT_DATA,
  EDUCATION_DATA,
  PROFILE_DATA,
  PROJECTS_DATA,
  SKILLS_DATA,
} from '../data/portfolioData';

function sanitizePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, (char) => {
      if (char === '·') return '-';
      if (char === '–' || char === '—') return '-';
      if (char === '’' || char === '‘') return "'";
      if (char === '“' || char === '”') return '"';
      return ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

export interface ContactLinksState {
  email: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  linkedinHandle: string;
}

export function buildPlaceholderResumePdfBlob(contact?: ContactLinksState): Blob {
  const activeEmail = contact?.email || PROFILE_DATA.email;
  const activeGithub = contact?.githubHandle || PROFILE_DATA.githubHandle;
  const activeLinkedin = contact?.linkedinHandle || PROFILE_DATA.linkedinHandle;

  const commands: string[] = [];
  let y = 748;

  const addLine = (
    text: string,
    options: { font?: 'F1' | 'F2'; size?: number; x?: number; leading?: number } = {}
  ) => {
    const font = options.font ?? 'F1';
    const size = options.size ?? 10;
    const x = options.x ?? 54;
    const leading = options.leading ?? size + 4;
    commands.push(
      `BT /${font} ${size} Tf ${x} ${y} Td (${sanitizePdfText(text)}) Tj ET`
    );
    y -= leading;
  };

  const addDivider = () => {
    y -= 2;
    commands.push(`0.75 w 0.78 0.80 0.85 RG 54 ${y} m 558 ${y} l S`);
    y -= 14;
  };

  // Header
  addLine(PROFILE_DATA.name, { font: 'F2', size: 20, leading: 24 });
  addLine(PROFILE_DATA.headline, { font: 'F1', size: 11, leading: 15 });
  addLine(`${activeEmail}  |  ${activeGithub}  |  ${activeLinkedin}`, {
    font: 'F1',
    size: 9,
    leading: 14,
  });
  addDivider();

  // Summary
  addLine('SUMMARY', { font: 'F2', size: 11, leading: 15 });
  for (const line of wrapText(ABOUT_DATA.paragraphs[0], 92)) {
    addLine(line, { font: 'F1', size: 9.5, leading: 13 });
  }
  y -= 6;

  // Education
  addLine('EDUCATION', { font: 'F2', size: 11, leading: 15 });
  const primaryEdu = EDUCATION_DATA[0];
  addLine(`${primaryEdu.degree}`, { font: 'F2', size: 10, leading: 13 });
  addLine(`${primaryEdu.institution}  |  ${primaryEdu.period}  |  ${primaryEdu.scoreLabel}`, {
    font: 'F1',
    size: 9.5,
    leading: 13,
  });
  for (const line of wrapText(`Coursework: ${primaryEdu.coursework.join(', ')}`, 92)) {
    addLine(line, { font: 'F1', size: 9, leading: 12 });
  }
  y -= 6;

  // Technical Skills
  addLine('TECHNICAL SKILLS', { font: 'F2', size: 11, leading: 15 });
  const skillNames = SKILLS_DATA.map((s) => `${s.name} (${s.tools.replace(/ · /g, ', ')})`);
  for (const item of skillNames) {
    for (const line of wrapText(`- ${item}`, 90)) {
      addLine(line, { font: 'F1', size: 9, leading: 12 });
    }
  }
  y -= 6;

  // Projects
  addLine('SELECTED AI & ML PROJECTS', { font: 'F2', size: 11, leading: 15 });
  for (const project of PROJECTS_DATA) {
    addLine(`${project.title}  (${project.stack.join(', ')})`, {
      font: 'F2',
      size: 10,
      leading: 13,
    });
    for (const line of wrapText(project.summary, 92)) {
      addLine(line, { font: 'F1', size: 9, leading: 12 });
    }
    y -= 4;
  }

  const streamContent = commands.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function triggerResumeDownload(
  customPdfUrl?: string | null,
  customFileName?: string | null,
  contact?: ContactLinksState
) {
  if (customPdfUrl) {
    const link = document.createElement('a');
    link.href = customPdfUrl;
    link.download = customFileName || 'Vyshnavi_J_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return;
  }

  const blob = buildPlaceholderResumePdfBlob(contact);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Vyshnavi_J_Resume_Placeholder.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
