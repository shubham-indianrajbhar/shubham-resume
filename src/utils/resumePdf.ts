import { SERVICES_LIST, SITE_CONFIG, SOFTWARE_SKILLS } from '../data/portfolioData';

function escapePdfText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-');
}

/**
 * Generates a clean, valid single-page PDF resume using standard Type1 Helvetica fonts
 * containing only verified facts from SITE_CONFIG (no invented clients or awards).
 */
export function downloadResumePdf(): void {
  const lines: Array<{ text: string; size: number; bold?: boolean; y: number }> = [];
  let y = 755;

  const pushLine = (text: string, size = 10, bold = false, spacing = 16) => {
    lines.push({ text: escapePdfText(text), size, bold, y });
    y -= spacing;
  };

  pushLine(SITE_CONFIG.brandName, 22, true, 24);
  pushLine(SITE_CONFIG.role, 12, false, 18);
  pushLine(
    `${SITE_CONFIG.contact.location}  |  ${SITE_CONFIG.contact.email}  |  ${SITE_CONFIG.contact.whatsappDisplay}`,
    9.5,
    false,
    26
  );

  pushLine('PROFILE', 12, true, 16);
  pushLine(
    'Freelance Video Editor & Motion Graphics Designer focused on narrative pacing,',
    10,
    false,
    14
  );
  pushLine(
    'kinetic typography, custom transitions, sound design, and cinematic color grading.',
    10,
    false,
    14
  );
  pushLine(
    'Continuously refining post-production craft for creators, brands, and agencies.',
    10,
    false,
    24
  );

  pushLine('CORE SERVICES', 12, true, 16);
  SERVICES_LIST.forEach((service) => {
    pushLine(`- ${service.title}: ${service.deliverables}`, 10, false, 15);
  });

  y -= 10;
  pushLine('SOFTWARE & WORKFLOW FOCUS', 12, true, 16);
  SOFTWARE_SKILLS.forEach((skill) => {
    pushLine(`- ${skill.name} (${skill.role}): ${skill.focusAreas.join(', ')}`, 10, false, 15);
  });

  y -= 10;
  pushLine('CREATIVE WORKFLOW', 12, true, 16);
  pushLine(
    '01. Understanding the Vision  ->  02. Planning the Edit  ->  03. Editing & Motion Design',
    10,
    false,
    15
  );
  pushLine('04. Color Grading & Sound  ->  05. Final Platform-Optimized Delivery', 10, false, 24);

  pushLine('LINKS', 12, true, 16);
  pushLine(`Instagram: ${SITE_CONFIG.contact.instagramUrl}`, 9.5, false, 14);
  pushLine(`LinkedIn: ${SITE_CONFIG.contact.linkedinUrl}`, 9.5, false, 14);

  const streamOps = [
    'BT',
    ...lines.map(
      (l) =>
        `/${l.bold ? 'F2' : 'F1'} ${l.size} Tf 1 0 0 1 54 ${l.y} Tm (${l.text}) Tj`
    ),
    'ET',
  ].join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamOps.length} >>\nstream\n${streamOps}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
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
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Shubham_Rajbhar_Video_Editor_Resume.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
