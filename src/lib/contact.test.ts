import assert from 'node:assert/strict';
import net from 'node:net';
import test from 'node:test';
import {
  buildContactEmailText,
  buildWhatsAppChatUrl,
  validateContactForm,
  WHATSAPP_DISPLAY_NUMBER,
} from './contact.ts';
import { sanitizeInternalPath } from './router.tsx';
import { serializeJsonLd } from './seo.ts';
import {
  detectAppBasePath,
  resolveAssetUrl,
  stripBasePath,
  withBasePath,
} from './basePath.ts';
import { isStaticPagesHost, submitContactMessage } from './contactDelivery.ts';
import { DEFAULT_CONTACT_RECIPIENT, processContactSubmission } from '../../server/contactMailer.ts';

test('validateContactForm rejects empty or invalid inputs and enforces GDPR privacy consent', () => {
  const result = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    message: 'Troppo',
    privacyAccepted: false,
  });

  assert.equal(result.isValid, false);
  assert.equal(result.isSpam, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.message);
  assert.ok(result.errors.privacyAccepted);
});

test('validateContactForm strips CRLF control chars and builds clean email body text', () => {
  const result = validateContactForm({
    name: 'Maria\r\nBcc: spam@example.com',
    email: 'maria.rossi@example.it',
    message: 'Buongiorno,\r\nvorrei un consiglio per un rosario da regalare alla Prima Comunione.',
    privacyAccepted: true,
    website: '',
  });

  assert.equal(result.isValid, true);
  assert.equal(result.isSpam, false);
  assert.equal(result.sanitized.name.includes('\r'), false);
  assert.equal(result.sanitized.name.includes('\n'), false);

  const body = buildContactEmailText(result.sanitized);
  assert.ok(body.includes('Nome: Maria Bcc: spam@example.com'));
  assert.ok(body.includes('Email: maria.rossi@example.it'));
  assert.ok(body.includes('rosario da regalare'));
});

test('validateContactForm blocks honeypot spam submissions', () => {
  const result = validateContactForm({
    name: 'Mario Rossi',
    email: 'mario@example.it',
    message: 'Messaggio automatico di test per spam bot.',
    privacyAccepted: true,
    website: 'https://spam.example',
  });

  assert.equal(result.isSpam, true);
  assert.equal(result.isValid, false);
});

test('processContactSubmission delivers email to close2me@tiscali.it over SMTP', async () => {
  assert.equal(DEFAULT_CONTACT_RECIPIENT, 'close2me@tiscali.it');

  let receivedRcpt = '';
  let receivedData = '';

  const smtpServer = net.createServer((socket) => {
    let inData = false;
    let buffer = '';
    socket.write('220 localhost ESMTP Test\r\n');

    socket.on('data', (chunk) => {
      buffer += chunk.toString('utf8');
      if (inData) {
        const endIdx = buffer.indexOf('\r\n.\r\n');
        if (endIdx !== -1) {
          receivedData = buffer.slice(0, endIdx);
          buffer = buffer.slice(endIdx + 5);
          inData = false;
          socket.write('250 2.0.0 OK queued\r\n');
        }
        return;
      }

      let lineIdx = buffer.indexOf('\r\n');
      while (lineIdx !== -1) {
        const line = buffer.slice(0, lineIdx);
        buffer = buffer.slice(lineIdx + 2);
        const upper = line.toUpperCase();
        if (upper.startsWith('EHLO') || upper.startsWith('HELO')) {
          socket.write('250-localhost\r\n250 SIZE 10240000\r\n');
        } else if (upper.startsWith('MAIL FROM:')) {
          socket.write('250 2.1.0 OK\r\n');
        } else if (upper.startsWith('RCPT TO:')) {
          receivedRcpt = line;
          socket.write('250 2.1.5 OK\r\n');
        } else if (upper === 'DATA') {
          inData = true;
          socket.write('354 End data with <CR><LF>.<CR><LF>\r\n');
          break;
        } else if (upper === 'QUIT') {
          socket.write('221 2.0.0 Bye\r\n');
          socket.end();
          break;
        } else {
          socket.write('250 OK\r\n');
        }
        lineIdx = buffer.indexOf('\r\n');
      }
    });
  });

  await new Promise<void>((resolve) => smtpServer.listen(0, '127.0.0.1', resolve));
  const address = smtpServer.address();
  assert.ok(address && typeof address === 'object');

  try {
    const result = await processContactSubmission(
      {
        name: 'Giulia Bianchi',
        email: 'giulia.bianchi@example.it',
        message: 'Vorrei un consiglio su una medaglietta in argento per un battesimo.',
        privacyAccepted: true,
        website: '',
      },
      {
        SMTP_HOST: '127.0.0.1',
        SMTP_PORT: String(address.port),
        SMTP_SECURE: 'false',
        SMTP_FROM: 'noreply@articolisacrionline.it',
      }
    );

    assert.equal(result.ok, true);
    assert.equal(result.deliveredVia, 'smtp');
    assert.equal(result.envelopeTo, 'close2me@tiscali.it');
    assert.ok(receivedRcpt.toLowerCase().includes('close2me@tiscali.it'));
    assert.ok(receivedData.includes('Reply-To: giulia.bianchi@example.it'));
    assert.ok(receivedData.includes('Giulia Bianchi'));
    assert.ok(receivedData.includes('medaglietta in argento'));
  } finally {
    await new Promise<void>((resolve) => smtpServer.close(() => resolve()));
  }
});

test('processContactSubmission fails safely in production if SMTP is unconfigured', async () => {
  const result = await processContactSubmission(
    {
      name: 'Luca Verdi',
      email: 'luca@example.it',
      message: 'Richiesta di informazioni per un regalo di Prima Comunione.',
      privacyAccepted: true,
      website: '',
    },
    { NODE_ENV: 'production' }
  );

  assert.equal(result.ok, false);
  assert.equal(result.status, 503);
  assert.equal(result.error?.includes('close2me@tiscali.it'), false);
});

test('buildWhatsAppChatUrl targets +573159530496 via official https://wa.me link', () => {
  assert.equal(WHATSAPP_DISPLAY_NUMBER, '+573159530496');
  const url = buildWhatsAppChatUrl('Salve, cerco una croce in argento');
  assert.ok(url.startsWith('https://wa.me/573159530496?text='));
  assert.ok(url.includes('croce%20in%20argento'));
});

test('sanitizeInternalPath blocks javascript:, data:, protocol-relative, and external origins', () => {
  assert.equal(sanitizeInternalPath('/categorie/rosari-e-corone?sort=asc'), '/categorie/rosari-e-corone?sort=asc');
  assert.equal(sanitizeInternalPath('#categorie-principali'), '/#categorie-principali');
  assert.equal(sanitizeInternalPath('javascript:alert(1)'), '/');
  assert.equal(sanitizeInternalPath('data:text/html,<script>alert(1)</script>'), '/');
  assert.equal(sanitizeInternalPath('//evil.example/phish'), '/');
  assert.equal(sanitizeInternalPath('https://evil.example/phish'), '/');
  assert.equal(sanitizeInternalPath('/\\evil.example'), '/');
});

test('serializeJsonLd escapes closing script tags to prevent JSON-LD script breakout', () => {
  const serialized = serializeJsonLd({
    name: '</script><img src=x onerror=alert(1)>',
    note: 'A & B',
  });
  assert.equal(serialized.includes('</script>'), false);
  assert.equal(serialized.includes('<'), false);
  assert.equal(serialized.includes('>'), false);
  assert.equal(serialized.includes('&'), false);
  assert.ok(serialized.includes('\\u003c/script\\u003e'));
});

test('basePath helpers detect GitHub Pages subpath and resolve routes and assets cleanly', () => {
  assert.equal(
    detectAppBasePath('./', 'https://utente.github.io/articoli-sacri/assets/index-abc123.js'),
    '/articoli-sacri'
  );
  assert.equal(
    detectAppBasePath('/articoli-sacri/', 'https://utente.github.io/articoli-sacri/assets/index-abc123.js'),
    '/articoli-sacri'
  );
  assert.equal(
    detectAppBasePath('/', 'http://localhost:3000/src/lib/basePath.ts'),
    ''
  );
  assert.equal(stripBasePath('/articoli-sacri/', '/articoli-sacri'), '/');
  assert.equal(
    stripBasePath('/articoli-sacri/categorie/rosari-e-corone', '/articoli-sacri'),
    '/categorie/rosari-e-corone'
  );
  assert.equal(
    withBasePath('/categorie/rosari-e-corone', '/articoli-sacri'),
    '/articoli-sacri/categorie/rosari-e-corone'
  );
  assert.equal(
    resolveAssetUrl('/src/assets/images/hero.jpg', '/articoli-sacri'),
    '/articoli-sacri/src/assets/images/hero.jpg'
  );
  assert.equal(
    resolveAssetUrl('/illustrations/statua-madonna-avorio.svg', '/articoli-sacri'),
    '/articoli-sacri/illustrations/statua-madonna-avorio.svg'
  );
  assert.equal(
    resolveAssetUrl('https://cdn.example.com/a.jpg', '/articoli-sacri'),
    'https://cdn.example.com/a.jpg'
  );
});

test('submitContactMessage uses FormSubmit AJAX on GitHub Pages and handles 405 fallback cleanly', async () => {
  assert.equal(isStaticPagesHost('jacopococcia.github.io'), true);
  assert.equal(isStaticPagesHost('localhost'), false);

  const calls: Array<{ url: string; body: string }> = [];
  const mockFetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    calls.push({ url, body: String(init?.body ?? '') });
    return new Response(JSON.stringify({ success: 'true', message: 'Email sent' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }) as typeof fetch;

  const ghResult = await submitContactMessage(
    {
      name: 'Giulia Bianchi',
      email: 'giulia@example.it',
      message: 'Vorrei informazioni su un rosario in legno di ulivo.',
    },
    { hostname: 'jacopococcia.github.io', fetchFn: mockFetch }
  );

  assert.equal(ghResult.ok, true);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, 'https://formsubmit.co/ajax/close2me%40tiscali.it');
  assert.ok(calls[0].body.includes('Giulia Bianchi'));
  assert.ok(calls[0].body.includes('giulia@example.it'));

  // Fallback when /api/contact returns 405 on any static host
  const fallbackUrls: string[] = [];
  const fallbackFetch = (async (input: RequestInfo | URL) => {
    const url = String(input);
    fallbackUrls.push(url);
    if (url === '/api/contact') {
      return new Response('Method Not Allowed', { status: 405 });
    }
    return new Response(
      JSON.stringify({ success: 'false', message: 'This form needs Activation.' }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  }) as typeof fetch;

  const activationResult = await submitContactMessage(
    {
      name: 'Marco Neri',
      email: 'marco@example.it',
      message: 'Richiesta su crocifisso da parete in legno di noce.',
    },
    { hostname: 'www.miosito-statico.it', fetchFn: fallbackFetch }
  );

  assert.deepEqual(fallbackUrls, [
    '/api/contact',
    'https://formsubmit.co/ajax/close2me%40tiscali.it',
  ]);
  assert.equal(activationResult.ok, false);
  assert.equal(activationResult.needsActivation, true);
  assert.equal(activationResult.error?.includes('close2me@tiscali.it'), false);
});
