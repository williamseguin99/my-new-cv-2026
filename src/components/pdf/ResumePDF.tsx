import {
  Document,
  Page,
  View,
  Text,
  Link,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";
import type { Dictionary } from "@/i18n/types";

// ─── Font registration ─────────────────────────────────────────────────────
const QUICKSAND_REGULAR_TTF =
  "https://cdn.jsdelivr.net/fontsource/fonts/quicksand@latest/latin-400-normal.ttf";
const QUICKSAND_BOLD_TTF =
  "https://cdn.jsdelivr.net/fontsource/fonts/quicksand@latest/latin-700-normal.ttf";

try {
  Font.register({
    family: "Quicksand",
    fonts: [
      { src: QUICKSAND_REGULAR_TTF, fontWeight: 400 },
      { src: QUICKSAND_BOLD_TTF, fontWeight: 700 },
    ],
  });
} catch {
  // If font registration fails (e.g. during edge runtimes), react-pdf will fall back.
}

const FONT_FAMILY = "Quicksand";
const FONT_BOLD = "Quicksand";

Font.registerHyphenationCallback((word) => [word]);

// ─── Emoji sanitizer ──────────────────────────────────────────────────────
const ALL_EMOJI_RE =
  /[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE00}-\u{FEFF}\u{E0000}-\u{E01FF}]/gu;

function sanitize(str: string): string {
  return str
    .replace(ALL_EMOJI_RE, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function formatEducationNote(key: (typeof SCHOOL_KEYS)[number], note?: string) {
  if (!note) return "";
  if (key !== "jean_giono") return note;

  return (
    note
      // Remove any GPA parenthetical, e.g. "(≈ 4.3 GPA)" or "(H 4.3 GPA)"
      .replace(/\s*\([^)]*GPA[^)]*\)\.?/gi, ".")
      // Remove committee date ranges in parentheses, e.g. "(2016–17)"
      .replace(/\s*\(\d{4}\s*[–-]\s*\d{2}\)\b/g, "")
      .replace(/\s{2,}/g, " ")
      .replace(/\s+\./g, ".")
      .trim()
  );
}

// ─── Color tokens ─────────────────────────────────────────────────────────
const C = {
  primary: "#5e0b15",
  accent: "#ffba7a",
  body: "#2a2a2a",
  muted: "#666666",
  light: "#999999",
  white: "#ffffff",
  divider: "#e0e0e0",
} as const;

// ─── Styles ───────────────────────────────────────────────────────────────
const S = StyleSheet.create({
  page: {
    backgroundColor: C.white,
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    paddingTop: 36,
    paddingBottom: 36,
    paddingLeft: 36,
    paddingRight: 36,
    fontSize: 9,
    color: C.body,
  },
  columns: {
    flexDirection: "row",
    gap: 18,
    flex: 1,
  },
  leftCol: {
    flex: 3,
    flexDirection: "column",
    gap: 0,
  },
  rightCol: {
    flex: 7,
    flexDirection: "column",
    gap: 0,
  },
  name: {
    fontSize: 22,
    fontFamily: FONT_BOLD,
    fontWeight: 700,
    color: C.primary,
    lineHeight: 1.1,
    marginBottom: 2,
  },
  headline: {
    fontSize: 9,
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    color: C.muted,
    marginBottom: 10,
    letterSpacing: 0.3,
  },
  sectionHeading: {
    fontSize: 7,
    fontFamily: FONT_BOLD,
    fontWeight: 700,
    color: C.primary,
    textTransform: "uppercase",
    letterSpacing: 1.2,
    marginBottom: 5,
    marginTop: 12,
  },
  accentRule: {
    borderBottomWidth: 1.5,
    borderBottomColor: C.accent,
    marginBottom: 6,
  },
  contactRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 3,
    gap: 4,
  },
  contactLabel: {
    fontSize: 8,
    fontFamily: FONT_BOLD,
    fontWeight: 700,
    color: C.muted,
    width: 14,
    paddingTop: 0.5,
  },
  contactValue: {
    fontSize: 8,
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    color: C.body,
    flex: 1,
    lineHeight: 1.3,
  },
  contactLink: {
    fontSize: 8,
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    color: C.primary,
    textDecoration: "none",
    flex: 1,
    lineHeight: 1.3,
  },
  eduEntry: {
    marginBottom: 8,
  },
  eduInstitution: {
    fontSize: 8,
    fontFamily: FONT_BOLD,
    fontWeight: 700,
    color: C.body,
    lineHeight: 1.3,
  },
  eduCredential: {
    fontSize: 7.5,
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    color: C.muted,
    lineHeight: 1.3,
  },
  eduDate: {
    fontSize: 7,
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    color: C.accent,
    marginTop: 1,
  },
  eduNote: {
    fontSize: 7,
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    color: C.light,
    marginTop: 1,
    lineHeight: 1.3,
  },
  skillGroup: {
    marginBottom: 5,
  },
  skillGroupLabel: {
    fontSize: 7,
    fontFamily: FONT_BOLD,
    fontWeight: 700,
    color: C.muted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  skillGroupBody: {
    fontSize: 7.5,
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    color: C.body,
    lineHeight: 1.4,
  },
  achievementEntry: {
    marginBottom: 5,
  },
  achievementTitle: {
    fontSize: 8,
    fontFamily: FONT_BOLD,
    fontWeight: 700,
    color: C.body,
    lineHeight: 1.3,
  },
  achievementBody: {
    fontSize: 7,
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    color: C.muted,
    lineHeight: 1.4,
    marginTop: 1,
  },
  summaryBox: {
    borderLeftWidth: 2.5,
    borderLeftColor: C.accent,
    paddingLeft: 8,
    marginBottom: 4,
    marginTop: 2,
  },
  summaryText: {
    fontSize: 9,
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    color: C.body,
    lineHeight: 1.55,
  },
  summarySubText: {
    fontSize: 8,
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    color: C.muted,
    lineHeight: 1.5,
    marginTop: 4,
  },
  langRow: {
    flexDirection: "row",
    gap: 6,
    marginTop: 4,
    marginBottom: 2,
  },
  langPill: {
    fontSize: 7,
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    color: C.primary,
    borderWidth: 0.5,
    borderColor: C.accent,
    borderRadius: 3,
    paddingHorizontal: 4,
    paddingVertical: 1.5,
  },
  expEntry: {
    marginBottom: 9,
  },
  expHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 1,
  },
  expTitle: {
    fontSize: 9,
    fontFamily: FONT_BOLD,
    fontWeight: 700,
    color: C.body,
    flex: 1,
  },
  expDate: {
    fontSize: 7.5,
    fontFamily: FONT_BOLD,
    fontWeight: 700,
    color: C.accent,
    textAlign: "right",
  },
  bulletRow: {
    flexDirection: "row",
    gap: 4,
    marginBottom: 2,
  },
  bulletDot: {
    fontSize: 7.5,
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    color: C.accent,
    paddingTop: 1,
    width: 6,
  },
  bulletText: {
    fontSize: 7.5,
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    color: C.muted,
    lineHeight: 1.4,
    flex: 1,
  },
  expDivider: {
    borderBottomWidth: 0.5,
    borderBottomColor: C.divider,
    marginBottom: 8,
  },
  expCompanyRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    marginBottom: 3,
  },
  expCompanyInline: {
    fontSize: 8,
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    color: C.primary,
    textDecoration: "none",
  },
  expCompanySep: {
    fontSize: 8,
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    color: C.primary,
    marginHorizontal: 3,
  },
  contractBadge: {
    marginLeft: 5,
    borderWidth: 0.5,
    borderColor: C.accent,
    borderRadius: 2.5,
    paddingHorizontal: 3,
    paddingTop: 1,
    paddingBottom: 0.5,
  },
  contractBadgeText: {
    fontSize: 5.5,
    fontFamily: FONT_BOLD,
    fontWeight: 700,
    color: C.primary,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  referralBox: {
    borderLeftWidth: 1.5,
    borderLeftColor: C.accent,
    paddingLeft: 5,
    marginBottom: 3,
  },
  referralText: {
    fontSize: 7.5,
    fontFamily: FONT_BOLD,
    fontWeight: 700,
    color: C.primary,
    lineHeight: 1.35,
  },
});

// ─── Static URL config (not text content — not from dict) ─────────────────
type RoleKey = keyof Dictionary["career"]["roles"];

const ROLE_URLS: Partial<Record<RoleKey, string>> = {
  humanise: "https://www.humanise.world/",
  signe_local: "https://www.signelocal.com",
  belvoir: "https://www.manoirs.ca",
  renovco: "https://www.renovco.com",
  elections_canada: "https://www.elections.ca/",
  costco: "https://www.costco.ca/",
  public_outreach: "https://www.publicoutreachgroup.com",
};

interface PdfEntry {
  id: string;
  title: string;
  dates: string;
  employers: { name: string; url?: string }[];
  contract?: boolean;
  referral?: string;
  bullets: string[];
}

// Le Belvoir and Signé Local stay separate cards on the website but are
// combined into a single fractional-controller entry in the PDF.
function buildPdfEntries(dict: Dictionary): PdfEntry[] {
  const { roles, fractional } = dict.career;
  const single = (key: RoleKey, contract = false): PdfEntry => ({
    id: key,
    title: roles[key].title,
    dates: roles[key].dates,
    employers: [{ name: roles[key].company, url: ROLE_URLS[key] }],
    contract,
    bullets: roles[key].bullets,
  });

  return [
    single("alan_allman", true),
    single("humanise"),
    {
      id: "fractional",
      title: fractional.title,
      dates: roles.belvoir.dates,
      employers: [
        { name: roles.belvoir.company, url: ROLE_URLS.belvoir },
        { name: roles.signe_local.company, url: ROLE_URLS.signe_local },
      ],
      contract: true,
      referral: fractional.referral,
      bullets: fractional.pdf_bullets,
    },
    single("renovco"),
  ];
}

const SCHOOL_KEYS = ["sherbrooke", "hec", "uc3m", "jean_giono"] as const;

// ─── Sub-components ───────────────────────────────────────────────────────

function SectionHeading({ label }: { label: string }) {
  return (
    <View>
      <Text style={S.sectionHeading}>{sanitize(label)}</Text>
      <View style={S.accentRule} />
    </View>
  );
}

function Bullet({ text }: { text: string }) {
  return (
    <View style={S.bulletRow}>
      <Text style={S.bulletDot}>{"\u2022"}</Text>
      <Text style={S.bulletText}>{sanitize(text)}</Text>
    </View>
  );
}

// ─── Left Column ──────────────────────────────────────────────────────────

function LeftColumn({ dict }: { dict: Dictionary }) {
  const skills = [
    {
      label: dict.pdf.skills.systems_label,
      body: dict.pdf.skills.systems_body,
    },
    {
      label: dict.pdf.skills.accounting_label,
      body: dict.pdf.skills.accounting_body,
    },
    {
      label: dict.pdf.skills.process_label,
      body: dict.pdf.skills.process_body,
    },
  ];

  return (
    <View style={S.leftCol}>
      {/* Name */}
      <Text style={S.name}>{"William Seguin"}</Text>
      <Text style={S.headline}>{sanitize(dict.pdf.headline)}</Text>

      {/* Contact */}
      <SectionHeading label={dict.pdf.section_contact} />
      <View style={S.contactRow}>
        <Text style={S.contactLabel}>{"@"}</Text>
        <Link src="mailto:hello@williamseguin.com" style={S.contactLink}>
          {"hello@williamseguin.com"}
        </Link>
      </View>
      <View style={S.contactRow}>
        <Text style={S.contactLabel}>{"Tel"}</Text>
        <Link src="tel:+14388386087" style={S.contactLink}>
          {"+1 (438) 838-6087"}
        </Link>
      </View>
      <View style={S.contactRow}>
        <Text style={S.contactLabel}>{"Web"}</Text>
        <Link src="https://www.williamseguin.com" style={S.contactLink}>
          {"williamseguin.com"}
        </Link>
      </View>
      <View style={S.contactRow}>
        <Text style={S.contactLabel}>{"in"}</Text>
        <Link
          src="https://www.linkedin.com/in/william-seguin-cpa"
          style={S.contactLink}
        >
          {"william-seguin-cpa"}
        </Link>
      </View>
      <View style={S.contactRow}>
        <Text style={S.contactLabel}>{"Loc"}</Text>
        <Text style={S.contactValue}>{"Montreal, QC"}</Text>
      </View>

      {/* Education */}
      <SectionHeading label={dict.pdf.section_education} />
      {SCHOOL_KEYS.map((key) => {
        const school = dict.education.schools[key];
        const note = formatEducationNote(
          key,
          school.notes as string | undefined,
        );
        return (
          <View key={key} style={S.eduEntry}>
            <Text style={S.eduInstitution}>{sanitize(school.institution)}</Text>
            <Text style={S.eduCredential}>{sanitize(school.credential)}</Text>
            <Text style={S.eduDate}>{sanitize(school.dates)}</Text>
            {note ? <Text style={S.eduNote}>{sanitize(note)}</Text> : null}
          </View>
        );
      })}

      {/* Skills */}
      <SectionHeading label={dict.pdf.section_skills} />
      {skills.map((sk) => (
        <View key={sk.label} style={S.skillGroup}>
          <Text style={S.skillGroupLabel}>{sanitize(sk.label)}</Text>
          <Text style={S.skillGroupBody}>{sanitize(sk.body)}</Text>
        </View>
      ))}

      {/* Achievements */}
      <SectionHeading label={dict.pdf.section_achievements} />
      <View style={S.achievementEntry}>
        <Text style={S.achievementTitle}>
          {sanitize(dict.pdf.achievements.poetry_title)}
        </Text>
        <Text style={S.achievementBody}>
          {"International French-language poetry competition (Nov 2016)"}
        </Text>
      </View>
      <View style={S.achievementEntry}>
        <Text style={S.achievementTitle}>
          {sanitize(dict.pdf.achievements.cpa_title)}
        </Text>
        <Text style={S.achievementBody}>
          {sanitize(dict.pdf.achievements.cpa_body)}
        </Text>
      </View>
    </View>
  );
}

// ─── Right Column ─────────────────────────────────────────────────────────

function RightColumn({ dict }: { dict: Dictionary }) {
  // Derive language pills by splitting the languages_body on " · " and taking the word before "("
  const langPills = (dict.pdf.skills.languages_body as string)
    .split(" · ")
    .map((entry) => entry.split("(")[0].trim());
  const entries = buildPdfEntries(dict);

  return (
    <View style={S.rightCol}>
      {/* Summary */}
      <SectionHeading label={dict.pdf.section_profile} />
      <View style={S.summaryBox}>
        <Text style={S.summaryText}>{sanitize(dict.pdf.profile_quote)}</Text>
      </View>
      <Text style={S.summarySubText}>{sanitize(dict.pdf.profile_sub)}</Text>

      {/* Language tags */}
      <View style={S.langRow}>
        {langPills.map((lang) => (
          <View key={lang} style={S.langPill}>
            <Text>{lang}</Text>
          </View>
        ))}
      </View>

      {/* Experience */}
      <SectionHeading label={dict.pdf.section_experience} />
      {entries.map((entry, i) => (
        <View key={entry.id} style={S.expEntry} wrap={false}>
          <View style={S.expHeader}>
            <Text style={S.expTitle}>{sanitize(entry.title)}</Text>
            <Text style={S.expDate}>{sanitize(entry.dates)}</Text>
          </View>
          <View style={S.expCompanyRow}>
            {entry.employers.map((emp, j) => (
              <View key={emp.name} style={{ flexDirection: "row" }}>
                {j > 0 && <Text style={S.expCompanySep}>{"·"}</Text>}
                {emp.url ? (
                  <Link src={emp.url} style={S.expCompanyInline}>
                    {sanitize(emp.name)}
                  </Link>
                ) : (
                  <Text style={S.expCompanyInline}>{sanitize(emp.name)}</Text>
                )}
              </View>
            ))}
            {entry.contract && (
              <View style={S.contractBadge}>
                <Text style={S.contractBadgeText}>
                  {sanitize(dict.career.contract_label)}
                </Text>
              </View>
            )}
          </View>
          {entry.referral && (
            <View style={S.referralBox}>
              <Text style={S.referralText}>{sanitize(entry.referral)}</Text>
            </View>
          )}
          {entry.bullets.map((b, j) => (
            <Bullet key={j} text={b} />
          ))}
          {i < entries.length - 1 && <View style={S.expDivider} />}
        </View>
      ))}
    </View>
  );
}

// ─── Document ─────────────────────────────────────────────────────────────

interface ResumePDFProps {
  dict: Dictionary;
}

export function ResumePDF({ dict }: ResumePDFProps) {
  return (
    <Document
      title={dict.pdf.document_title}
      author="William Seguin"
      subject="CPA - Assistant Financial Controller"
      keywords="CPA, accounting, financial controller, Montreal"
      creator="williamseguin.com"
    >
      <Page size="LETTER" style={S.page}>
        <View style={S.columns}>
          <LeftColumn dict={dict} />
          <RightColumn dict={dict} />
        </View>
      </Page>
    </Document>
  );
}
