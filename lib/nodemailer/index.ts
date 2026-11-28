import nodemailer from 'nodemailer';
import {WELCOME_EMAIL_TEMPLATE, NEWS_SUMMARY_EMAIL_TEMPLATE} from "@/lib/nodemailer/templates";

export const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.NODEMAILER_EMAIL!,
        pass: process.env.NODEMAILER_PASSWORD!,
    }
})

const getBaseUrl = () => process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';
const getFromAddress = () => process.env.NODEMAILER_EMAIL ?? 'no-reply@stocker.app';

export const sendWelcomeEmail = async ({ email, name, intro }: WelcomeEmailData) => {
    const htmlTemplate = WELCOME_EMAIL_TEMPLATE
        .replaceAll('{{name}}', name)
        .replaceAll('{{intro}}', intro)
        .replaceAll('{{dashboardUrl}}', getBaseUrl());

    const mailOptions = {
        from: `"Stocker" <${getFromAddress()}>`,
        to: email,
        subject: `Welcome to Stocker - your stock market toolkit is ready!`,
        text: 'Thanks for joining Stocker',
        html: htmlTemplate,
    }

    await transporter.sendMail(mailOptions);
}

export const sendNewsSummaryEmail = async (
    { email, date, newsContent }: { email: string; date: string; newsContent: string }
): Promise<void> => {
    const htmlTemplate = NEWS_SUMMARY_EMAIL_TEMPLATE
        .replaceAll('{{date}}', date)
        .replaceAll('{{newsContent}}', newsContent)
        .replaceAll('{{dashboardUrl}}', getBaseUrl());

    const mailOptions = {
        from: `"Stocker News" <${getFromAddress()}>`,
        to: email,
        subject: `📈 Market News Summary Today - ${date}`,
        text: `Today's market news summary from Stocker`,
        html: htmlTemplate,
    };

    await transporter.sendMail(mailOptions);
};

const escapeHtml = (value: string) =>
    value.replace(/[&<>"']/g, (char) => {
        const entities: Record<string, string> = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;',
        };
        return entities[char] ?? char;
    });

export const sendPriceAlertEmail = async ({
    email,
    symbol,
    company,
    name,
    direction,
    threshold,
    price,
}: {
    email: string;
    symbol: string;
    company: string;
    name: string;
    direction: 'upper' | 'lower';
    threshold: number;
    price: number;
}): Promise<void> => {
    const condition = direction === 'upper' ? 'rose above' : 'fell below';
    const stockUrl = `${getBaseUrl()}/stocks/${encodeURIComponent(symbol)}`;
    const safeName = escapeHtml(name || 'Price alert');
    const safeCompany = escapeHtml(company);
    const safeSymbol = escapeHtml(symbol);
    const html = `
        <div style="font-family:Arial,sans-serif;background:#0b110e;color:#CCDADC;padding:32px;">
            <div style="max-width:520px;margin:0 auto;background:#212328;border-radius:12px;padding:28px;">
                <p style="color:#C3F25A;font-size:12px;letter-spacing:2px;text-transform:uppercase;margin:0 0 12px;">Stocker price alert</p>
                <h1 style="color:#FFFFFF;font-size:22px;margin:0 0 16px;">${safeName}</h1>
                <p style="font-size:16px;line-height:1.6;margin:0 0 20px;">
                    ${safeCompany} (${safeSymbol}) ${condition} your threshold of
                    <strong style="color:#C3F25A;">$${threshold.toFixed(2)}</strong>.
                    The latest quote is <strong style="color:#FFFFFF;">$${price.toFixed(2)}</strong>.
                </p>
                <a href="${stockUrl}" style="display:inline-block;background:#C3F25A;color:#0b110e;text-decoration:none;font-weight:600;padding:12px 20px;border-radius:8px;">View ${safeSymbol} on Stocker</a>
                <p style="font-size:11px;color:#8a949c;margin:24px 0 0;">This alert is informational and is not financial advice.</p>
            </div>
        </div>`;

    await transporter.sendMail({
        from: `"Stocker Alerts" <${getFromAddress()}>`,
        to: email,
        subject: `${symbol} price alert: ${condition} $${threshold.toFixed(2)}`,
        text: `${company} (${symbol}) ${condition} $${threshold.toFixed(2)}. Latest quote: $${price.toFixed(2)}.`,
        html,
    });
};
