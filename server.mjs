import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import express from 'express';
import nodemailer from 'nodemailer';
import { createServer as createViteServer } from 'vite';

const app = express();
const port = Number(process.env.PORT || 5173);
const jobsFile = path.resolve('public/jobs.json');
const sessions = new Map();

app.use(express.json({ limit: '5mb' }));

app.post('/api/contact', async (request, response) => {
  const requiredFields = ['fullName', 'email', 'mobileNumber', 'enquiryType', 'message'];
  if (requiredFields.some((field) => !String(request.body[field] || '').trim())) {
    response.status(400).json({ error: 'Please complete every required field.' });
    return;
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPassword = process.env.SMTP_PASSWORD;
  const mailTo = process.env.MAIL_TO || process.env.SMTP_USER;
  if (!smtpHost || !smtpUser || !smtpPassword || !mailTo) {
    response.status(503).json({ error: 'Email service is not configured.' });
    return;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: { user: smtpUser, pass: smtpPassword },
    });
    await transporter.sendMail({
      from: process.env.MAIL_FROM || smtpUser,
      to: mailTo,
      replyTo: request.body.email,
      subject: `INS Marine Enquiry: ${request.body.enquiryType} - ${request.body.fullName}`,
      attachments: request.body.attachment?.content
        ? [{ filename: request.body.attachment.name, content: Buffer.from(request.body.attachment.content, 'base64') }]
        : [],
      text: [
        `Full Name: ${request.body.fullName}`,
        `Applicant Email: ${request.body.email}`,
        `Mobile / WhatsApp: ${request.body.mobileNumber}`,
        `Enquiry Type: ${request.body.enquiryType}`,
        '',
        'Message:',
        request.body.message,
      ].join('\n'),
    });
    response.json({ success: true });
  } catch {
    response.status(502).json({ error: 'Email delivery failed. Please check the SMTP configuration.' });
  }
});

const requireAdmin = (request, response, next) => {
  const token = request.headers.authorization?.replace(/^Bearer /, '');
  if (!token || !sessions.has(token)) {
    response.status(401).json({ error: 'Authentication required' });
    return;
  }
  next();
};

const readJobs = async () => {
  const contents = await fs.readFile(jobsFile, 'utf8');
  const jobs = JSON.parse(contents);
  if (!Array.isArray(jobs)) throw new Error('jobs.json must contain an array');
  return jobs;
};

app.post('/api/admin/login', (request, response) => {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    response.status(503).json({ error: 'Admin credentials are not configured' });
    return;
  }

  const suppliedEmail = crypto.createHash('sha256').update(String(request.body.email || '')).digest();
  const suppliedPassword = crypto.createHash('sha256').update(String(request.body.password || '')).digest();
  const validEmail = crypto.timingSafeEqual(suppliedEmail, crypto.createHash('sha256').update(email).digest());
  const validPassword = crypto.timingSafeEqual(suppliedPassword, crypto.createHash('sha256').update(password).digest());

  if (!validEmail || !validPassword) {
    response.status(401).json({ error: 'Invalid email or password' });
    return;
  }

  const token = crypto.randomUUID();
  sessions.set(token, Date.now());
  response.json({ token });
});

app.get('/api/admin/jobs', requireAdmin, async (request, response) => {
  try {
    response.json(await readJobs());
  } catch {
    response.status(500).json({ error: 'Unable to read jobs' });
  }
});

app.post('/api/admin/jobs', requireAdmin, async (request, response) => {
  const requiredFields = ['title', 'category', 'vesselType', 'location', 'experience', 'description', 'photo', 'photoAlt'];
  if (requiredFields.some((field) => !String(request.body[field] || '').trim())) {
    response.status(400).json({ error: 'All job fields are required' });
    return;
  }

  try {
    const jobs = await readJobs();
    const job = {
      id: jobs.reduce((highest, item) => Math.max(highest, Number(item.id) || 0), 0) + 1,
      ...request.body,
    };
    jobs.push(job);
    await fs.writeFile(jobsFile, `${JSON.stringify(jobs, null, 2)}\n`);
    response.status(201).json(job);
  } catch {
    response.status(500).json({ error: 'Unable to save job' });
  }
});

app.delete('/api/admin/jobs/:id', requireAdmin, async (request, response) => {
  try {
    const jobs = await readJobs();
    const nextJobs = jobs.filter((job) => String(job.id) !== String(request.params.id));
    if (nextJobs.length === jobs.length) {
      response.status(404).json({ error: 'Job not found' });
      return;
    }
    await fs.writeFile(jobsFile, `${JSON.stringify(nextJobs, null, 2)}\n`);
    response.status(204).end();
  } catch {
    response.status(500).json({ error: 'Unable to delete job' });
  }
});

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.resolve('dist')));
  app.get('*splat', (request, response) => response.sendFile(path.resolve('dist/index.html')));
} else {
  const vite = await createViteServer({ server: { middlewareMode: true }, appType: 'spa' });
  app.use(vite.middlewares);
}

app.listen(port, () => console.log(`INS Marine running at http://localhost:${port}`));
