import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFImage, type PDFPage, type RGB, } from "pdf-lib";
import { cv } from "@/lib/cv";
const PW = 595.28;
const PH = 841.89;
const SIDE_W = 184;
const SIDE_PAD = 22;
const MAIN_X = SIDE_W + 28;
const MAIN_W = PW - MAIN_X - 36;
const MAIN_TOP = 48;
const BOTTOM = 40;
const SIDEBAR_BG = rgb(0.09, 0.09, 0.09);
const SIDE_TEXT = rgb(0.96, 0.96, 0.96);
const SIDE_MUTED = rgb(0.66, 0.66, 0.66);
const SIDE_LABEL = rgb(0.6, 0.6, 0.6);
const SIDE_ITEM = rgb(0.85, 0.85, 0.85);
const INK = rgb(0.09, 0.09, 0.09);
const MUTED = rgb(0.42, 0.42, 0.42);
const LINE = rgb(0.85, 0.85, 0.85);
const TAG_BG = rgb(0.95, 0.95, 0.95);
const TAG_SIZE = 7.5;
const TAG_H = 13;
const TAG_GAP = 4;
function sanitize(text: string): string {
    return text
        .replace(/[’‘]/g, "'")
        .replace(/[“”]/g, '"')
        .replace(/…/g, "...")
        .replace(/[—–]/g, "-")
        .replace(/[\u00A0\u202F]/g, " ")
        .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
        .replace(/[\x81\x8D\x8F\x90\x9D]/g, "")
        .replace(/[^\x00-\xFF]/g, "");
}
function wrap(font: PDFFont, text: string, size: number, maxWidth: number): string[] {
    const words = sanitize(text).split(/\s+/).filter(Boolean);
    const lines: string[] = [];
    let line = "";
    for (const word of words) {
        const candidate = line ? `${line} ${word}` : word;
        if (font.widthOfTextAtSize(candidate, size) <= maxWidth)
            line = candidate;
        else {
            if (line)
                lines.push(line);
            line = word;
        }
    }
    if (line)
        lines.push(line);
    return lines.length ? lines : [""];
}
async function embedAvatar(doc: PDFDocument): Promise<PDFImage | null> {
    try {
        const bytes = await readFile(join(process.cwd(), "public", "avatar.jpg"));
        return await doc.embedJpg(bytes);
    }
    catch (error) {
        console.warn("[cv.pdf] avatar introuvable, PDF sans photo :", error instanceof Error ? error.message : error);
        return null;
    }
}
class PdfBuilder {
    readonly doc: PDFDocument;
    page: PDFPage;
    readonly regular: PDFFont;
    readonly bold: PDFFont;
    private my: number;
    private constructor(doc: PDFDocument, regular: PDFFont, bold: PDFFont) {
        this.doc = doc;
        this.regular = regular;
        this.bold = bold;
        this.page = doc.addPage([PW, PH]);
        this.my = PH - MAIN_TOP;
    }
    static async create() {
        const doc = await PDFDocument.create();
        const regular = await doc.embedFont(StandardFonts.Helvetica);
        const bold = await doc.embedFont(StandardFonts.HelveticaBold);
        return new PdfBuilder(doc, regular, bold);
    }
    drawSidebarBackground() {
        this.page.drawRectangle({ x: 0, y: 0, width: SIDE_W, height: PH, color: SIDEBAR_BG });
    }
    private addPage() {
        this.page = this.doc.addPage([PW, PH]);
        this.my = PH - MAIN_TOP;
    }
    private ensureSpace(h: number) {
        if (this.my - h < BOTTOM)
            this.addPage();
    }
    mainText(value: string, opts: {
        size?: number;
        bold?: boolean;
        color?: RGB;
        gapAfter?: number;
    } = {}) {
        const size = opts.size ?? 10;
        const font = opts.bold ? this.bold : this.regular;
        const lh = size * 1.4;
        for (const line of wrap(font, value, size, MAIN_W)) {
            this.ensureSpace(lh);
            this.page.drawText(sanitize(line), { x: MAIN_X, y: this.my - size, size, font, color: opts.color ?? INK });
            this.my -= lh;
        }
        this.my -= opts.gapAfter ?? 0;
    }
    mainHeading(label: string) {
        this.ensureSpace(24);
        this.my -= 8;
        this.page.drawText(sanitize(label.toUpperCase()), { x: MAIN_X, y: this.my - 9, size: 9.5, font: this.bold, color: MUTED });
        this.my -= 14;
        this.page.drawLine({ start: { x: MAIN_X, y: this.my + 2 }, end: { x: MAIN_X + MAIN_W, y: this.my + 2 }, thickness: 0.75, color: LINE });
        this.my -= 8;
    }
    space(amount: number) {
        this.my -= amount;
    }
    tags(list: string[]) {
        this.my -= 4;
        let curY = this.my - TAG_H;
        let tagLineX = MAIN_X;
        for (const rawTag of list) {
            const tag = sanitize(rawTag);
            let tw = this.regular.widthOfTextAtSize(tag, TAG_SIZE) + 10;
            if (tw > MAIN_W)
                tw = MAIN_W;
            if (tagLineX !== MAIN_X && tagLineX + tw > MAIN_X + MAIN_W) {
                tagLineX = MAIN_X;
                curY -= TAG_H + 3;
            }
            if (curY < BOTTOM) {
                this.my = curY;
                this.ensureSpace(TAG_H + 3);
                curY = this.my - TAG_H;
                tagLineX = MAIN_X;
            }
            this.page.drawRectangle({ x: tagLineX, y: curY, width: tw, height: TAG_H, color: TAG_BG, borderColor: LINE, borderWidth: 0.5 });
            this.page.drawText(tag, { x: tagLineX + 5, y: curY + 3.5, size: TAG_SIZE, font: this.regular, color: MUTED, maxWidth: tw - 8 });
            tagLineX += tw + TAG_GAP;
        }
        this.my = curY - 4;
    }
    drawSidebarContent(avatar: PDFImage | null) {
        const page = this.page;
        const sx = SIDE_PAD;
        const sideW = SIDE_W - SIDE_PAD * 2;
        let sy = PH - SIDE_PAD;
        const avatarSize = 84;
        if (avatar) {
            page.drawImage(avatar, { x: sx, y: sy - avatarSize, width: avatarSize, height: avatarSize });
            sy -= avatarSize + 14;
        }
        for (const line of wrap(this.bold, cv.name, 13, sideW)) {
            page.drawText(sanitize(line), { x: sx, y: sy - 13, size: 13, font: this.bold, color: SIDE_TEXT });
            sy -= 16;
        }
        sy -= 2;
        const [roleName, roleFocus] = cv.title.split("·").map((t) => t.trim());
        for (const line of wrap(this.regular, roleName ?? cv.title, 9.5, sideW)) {
            page.drawText(sanitize(line), { x: sx, y: sy - 9.5, size: 9.5, font: this.regular, color: SIDE_MUTED });
            sy -= 12;
        }
        if (roleFocus) {
            for (const line of wrap(this.regular, roleFocus, 9.5, sideW)) {
                page.drawText(sanitize(line), { x: sx, y: sy - 9.5, size: 9.5, font: this.regular, color: SIDE_MUTED });
                sy -= 12;
            }
        }
        sy -= 8;
        const sideLine = (text: string, size: number, font: PDFFont, color: RGB, w: number) => {
            for (const line of wrap(font, text, size, w)) {
                if (sy - size < BOTTOM)
                    return;
                page.drawText(sanitize(line), { x: sx, y: sy - size, size, font, color });
                sy -= size * 1.4;
            }
        };
        const sideSection = (label: string, lines: string[]) => {
            sy -= 10;
            if (sy - 14 < BOTTOM)
                return;
            page.drawText(sanitize(label.toUpperCase()), { x: sx, y: sy - 7, size: 7, font: this.bold, color: SIDE_LABEL });
            sy -= 14;
            for (const raw of lines)
                sideLine(raw, 9, this.regular, SIDE_ITEM, sideW);
        };
        sideSection("Contact", [
            cv.location,
            cv.email,
            cv.github.replace("https://", ""),
            "LinkedIn",
        ]);
        for (const group of cv.skills)
            sideSection(group.title, [...group.items]);
    }
    async save(): Promise<Uint8Array> {
        return this.doc.save();
    }
}
async function generateCvPdf(): Promise<Uint8Array> {
    "use cache";
    cacheLife("hours");
    const pdf = await PdfBuilder.create();
    pdf.drawSidebarBackground();
    const avatar = await embedAvatar(pdf.doc);
    pdf.drawSidebarContent(avatar);
    pdf.mainHeading("Profil");
    pdf.mainText(cv.profile, { size: 10.5, color: MUTED });
    pdf.mainHeading("Expérience");
    for (const exp of cv.experience) {
        pdf.mainText(exp.role, { size: 11.5, bold: true });
        pdf.mainText(exp.org, { size: 10, color: MUTED });
        pdf.mainText(exp.description, { size: 10, color: MUTED, gapAfter: 6 });
    }
    pdf.mainHeading("Projets");
    for (const project of cv.projects) {
        pdf.mainText(project.name + (project.note ? ` (${project.note})` : ""), { size: 11, bold: true });
        pdf.mainText(project.description, { size: 9.5, color: MUTED });
        pdf.tags(project.tags);
        if (project.href)
            pdf.mainText(project.href.replace("https://", ""), { size: 8, color: MUTED });
        pdf.space(8);
    }
    return pdf.save();
}
export async function GET() {
    const bytes = await generateCvPdf();
    return new Response(new Uint8Array(bytes), {
        headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename="cv-jean-de-dieu-mbumba.pdf"`,
        },
    });
}
