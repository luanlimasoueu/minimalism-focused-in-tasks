import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const modulePath = process.env.PLAYWRIGHT_MODULE_PATH;
const { chromium } = await import(modulePath ? pathToFileURL(modulePath).href : 'playwright-core');
const root = fileURLToPath(new URL('../', import.meta.url));
const evidence = fileURLToPath(new URL('../../evidencias/', import.meta.url));
await mkdir(evidence, { recursive: true });
const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript' };
const server = createServer(async (req, res) => {
  try {
    const requestPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const filename = path.resolve(root, '.' + (requestPath === '/' ? '/index.html' : requestPath));
    if (!filename.startsWith(root)) { res.writeHead(403); res.end(); return; }
    res.setHeader('Content-Type', mime[path.extname(filename)] || 'application/octet-stream');
    res.end(await readFile(filename));
  } catch { res.writeHead(404); res.end('Não encontrado'); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;
const executablePath = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
let browser;
const checks = [];
try {
  browser = await chromium.launch({ executablePath, headless: true });
  const context = await browser.newContext({ viewport: { width:1440, height:1000 }, reducedMotion:'reduce' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const shot = name => page.screenshot({ path: path.join(evidence, `${name}.png`), fullPage:true });
  const visible = async locator => { await locator.waitFor({ state:'visible' }); };
  const noOverflow = async () => assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  async function fillProject() {
    await page.getByRole('radio', { name:'Cozinha', exact:true }).check({ force:true });
    await page.getByLabel('Conte o que você precisa').fill('Armário para a cozinha, com espaço para o forno.');
  }
  async function fillContact() {
    await page.getByLabel('Seu nome', { exact:true }).fill('Pessoa de teste');
    await page.getByLabel('Telefone com DDD').fill('11 00000-0000');
  }
  await page.goto(base);
  await visible(page.getByRole('heading', { name:/Móveis sob medida/ }));
  await noOverflow(); await shot('01-inicio-desktop');
  await page.getByRole('link', { name:'Começar meu projeto' }).click();
  await page.getByRole('button', { name:'Continuar', exact:true }).click();
  await visible(page.getByText('Escolha o ambiente do seu projeto.', { exact:true }));
  await fillProject(); await shot('02-projeto-desktop');
  await page.getByRole('button', { name:'Continuar', exact:true }).click();
  await page.getByRole('button', { name:'Revisar projeto' }).click();
  await visible(page.getByText('Informe como podemos chamar você.', { exact:true }));
  await fillContact(); await shot('03-contato-desktop');
  await page.getByRole('button', { name:'Revisar projeto' }).click();
  await visible(page.getByRole('heading', { name:'Tudo do seu jeito?' }));
  await shot('04-revisao-desktop');
  await page.getByRole('link', { name:'Editar projeto', exact:true }).click();
  assert.equal(await page.getByLabel('Conte o que você precisa').inputValue(), 'Armário para a cozinha, com espaço para o forno.');
  await page.getByLabel('Conte o que você precisa').fill('Armário com espaço para forno e gavetas.');
  await page.getByRole('button', { name:'Continuar', exact:true }).click();
  assert.equal(await page.getByLabel('Seu nome', { exact:true }).inputValue(), 'Pessoa de teste');
  await page.getByRole('button', { name:'Revisar projeto' }).click();
  await visible(page.getByText('Armário com espaço para forno e gavetas.', { exact:true }));
  await page.getByRole('button', { name:'Concluir solicitação' }).click();
  assert.equal(await page.getByRole('button', { name:'Registrando…' }).isDisabled(), true);
  await visible(page.getByText('Solicitação registrada no protótipo.', { exact:true }));
  await shot('05-confirmacao-desktop');
  checks.push('ACE-MAR-01: conclusão sem foto; ACE-MAR-03: edição e preservação; ACE-MAR-04: campos obrigatórios; processamento sem segundo envio.');

  await page.goto(`${base}/index.html?falhaUpload=1&falhaEnvio=1#projeto`);
  await fillProject();
  await page.getByText('Adicionar uma referência', { exact:false }).click();
  await page.locator('#photo').setInputFiles({ name:'arquivo.html', mimeType:'text/html', buffer:Buffer.from('<p>Teste</p>') });
  await visible(page.locator('#file-error'));
  assert.equal(await page.locator('#file-error').textContent(), 'Escolha uma imagem JPEG ou PNG. Seu projeto continua preenchido.');
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Wl6vX8AAAAASUVORK5CYII=', 'base64');
  await page.locator('#photo').setInputFiles({ name:'referencia.png', mimeType:'image/png', buffer:png });
  await visible(page.getByRole('button', { name:'Tentar novamente', exact:true }));
  assert.match(await page.getByLabel('Conte o que você precisa').inputValue(), /forno/);
  await shot('06-falha-upload-desktop');
  await page.getByRole('button', { name:'Tentar novamente', exact:true }).click();
  await visible(page.getByText('Referência adicionada nesta aba.', { exact:true }));
  await page.getByRole('button', { name:'Continuar', exact:true }).click();
  await fillContact();
  await page.getByRole('button', { name:'Revisar projeto' }).click();
  await page.getByRole('button', { name:'Concluir solicitação' }).click();
  await visible(page.getByText('Não foi possível registrar a solicitação.', { exact:true }));
  await visible(page.getByText('11 00000-0000', { exact:true }));
  await shot('07-falha-registro-desktop');
  await page.getByRole('button', { name:'Tentar novamente', exact:true }).click();
  await visible(page.getByText('Solicitação registrada no protótipo.', { exact:true }));
  checks.push('ACE-MAR-02: falha no anexo, preservação e retentativa; ACE-MAR-04: formato inválido; ACE-MAR-05: falha e retentativa do registro.');

  for (const width of [390, 360]) {
    await page.setViewportSize({ width, height:844 });
    await page.goto(base);
    await noOverflow();
    if (width === 390) await shot('08-inicio-mobile');
    await page.getByRole('link', { name:'Começar meu projeto' }).click();
    await fillProject(); await noOverflow();
    if (width === 390) await shot('09-projeto-mobile');
    await page.getByRole('button', { name:'Continuar', exact:true }).click();
    await fillContact(); await noOverflow();
    if (width === 390) await shot('10-contato-mobile');
    await page.getByRole('button', { name:'Revisar projeto' }).click();
    await noOverflow();
    if (width === 390) await shot('11-revisao-mobile');
    await page.getByRole('button', { name:'Concluir solicitação' }).click();
    await visible(page.getByText('Solicitação registrada no protótipo.', { exact:true }));
    await noOverflow();
    if (width === 390) await shot('12-confirmacao-mobile');
  }
  checks.push('ACE-MAR-06 parcial: caminho automatizado e ausência de overflow em 1440, 390 e 360 px; teclado, leitor de tela e toque físico ainda precisam de avaliação própria.');
  await page.goto(`${base}/index.html?falhaUpload=1#projeto`);
  await fillProject();
  await page.getByText('Adicionar uma referência', { exact:false }).click();
  await page.locator('#photo').setInputFiles({ name:'referencia.png', mimeType:'image/png', buffer:png });
  await visible(page.getByRole('button', { name:'Continuar sem foto', exact:true }));
  await page.getByRole('button', { name:'Continuar sem foto', exact:true }).click();
  await page.getByRole('button', { name:'Continuar', exact:true }).click();
  await visible(page.getByLabel('Seu nome', { exact:true }));
  checks.push('ACE-MAR-02: continuação sem foto após falha também exercitada.');
  assert.deepEqual(errors, []);
  const report = { at:new Date().toISOString(), browser:await browser.version(), checks, pageErrors:errors, note:'Teste técnico do protótipo B. Não é comparação A/B/C nem estudo com usuários.' };
  await writeFile(path.join(evidence, 'resultado-tecnico.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
