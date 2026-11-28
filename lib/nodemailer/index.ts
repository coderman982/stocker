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
