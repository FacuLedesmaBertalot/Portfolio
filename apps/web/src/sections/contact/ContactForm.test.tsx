import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ContactPostcard } from '@/sections/contact/ContactPostcard';
import { renderWithProviders } from '@/test/renderWithProviders';
import type { Language } from '@/locales';

const valid = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  message: 'Hola, quiero charlar sobre un puesto.',
};

const reply = (status: number, body: unknown = {}) =>
  new Response(JSON.stringify(body), { status });

const api = (response: Response = reply(200)) =>
  vi.spyOn(globalThis, 'fetch').mockResolvedValue(response);

const field = (label: string) => screen.getByRole('textbox', { name: label });

async function setup(language: Language = 'es') {
  const user = userEvent.setup();
  await renderWithProviders(<ContactPostcard />, language);
  const send = () =>
    user.click(screen.getByRole('button', { name: /Enviar mensaje|Send message/ }));
  const fill = async (values: Partial<typeof valid> = {}) => {
    const data = { ...valid, ...values };
    await user.type(field('Tu mensaje'), data.message);
    await user.type(field('Tu nombre'), data.name);
    await user.type(field('Tu email'), data.email);
  };
  return { user, send, fill };
}

describe('ContactForm', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each([
    ['es', ['Escribí tu mensaje.', 'Escribí tu nombre.', 'Escribí tu email.']],
    ['en', ['Enter your message.', 'Enter your name.', 'Enter your email.']],
  ] as const)('marca los campos vacíos sin llamar a la API, en %s', async (language, errors) => {
    const fetchSpy = api();
    const { send } = await setup(language);

    await send();

    for (const error of errors) expect(await screen.findByText(error)).toBeDefined();
    const inputs = screen.getAllByRole('textbox');
    expect(inputs.map((input) => input.ariaInvalid)).toEqual(['true', 'true', 'true']);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('explica qué está mal en cada campo', async () => {
    const fetchSpy = api();
    const { send, fill } = await setup();

    await fill({ name: 'A', email: 'ada@', message: 'Hola' });
    await send();

    expect(await screen.findByText('Usá al menos 10 caracteres.')).toBeDefined();
    expect(screen.getByText('Usá al menos 2 caracteres.')).toBeDefined();
    expect(screen.getByText('El email no parece válido.')).toBeDefined();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('envía los datos a la API y confirma el envío', async () => {
    const fetchSpy = api();
    const { user, send, fill } = await setup();

    await fill();
    await send();

    expect(await screen.findByRole('heading', { name: 'Mensaje enviado' })).toBeDefined();
    expect(screen.getByText(`Te respondo a ${valid.email}.`)).toBeDefined();
    const [url, options] = fetchSpy.mock.calls[0];
    expect(url).toMatch(/\/api\/contact$/);
    expect(options?.method).toBe('POST');
    expect(JSON.parse(options?.body as string)).toEqual({ ...valid, website: '', lang: 'es' });

    await user.click(screen.getByRole('button', { name: 'Escribir otro mensaje' }));

    expect(field('Tu mensaje')).toBe(document.activeElement);
    expect(field('Tu nombre')).toHaveProperty('value', '');
  });

  it('avisa que está enviando y no deja repetir', async () => {
    let answer: (response: Response) => void = vi.fn();
    vi.spyOn(globalThis, 'fetch').mockReturnValue(
      new Promise((resolve) => {
        answer = resolve;
      }),
    );
    const { send, fill } = await setup();

    await fill();
    await send();

    const button = await screen.findByRole('button', { name: 'Enviando…' });
    expect(button).toHaveProperty('disabled', true);
    answer(reply(200));
    expect(await screen.findByRole('heading', { name: 'Mensaje enviado' })).toBeDefined();
  });

  it('muestra junto al campo el error que devuelve la API', async () => {
    api(
      reply(400, {
        error: 'errors.validation',
        fields: { message: 'errors.message.tooManyLinks' },
      }),
    );
    const { send, fill } = await setup();

    await fill();
    await send();

    expect(await screen.findByText('Podés incluir hasta 3 enlaces.')).toBeDefined();
    expect(screen.queryByRole('alert')).toBeNull();
    expect(field('Tu mensaje')).toBe(document.activeElement);
  });

  it.each([
    [
      'el límite de envíos',
      () => api(reply(429, { error: 'errors.rateLimit' })),
      /varios mensajes/,
    ],
    ['una caída del servidor', () => api(reply(500)), /No se pudo enviar/],
    [
      'un corte de conexión',
      () => vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('offline')),
      /No pudimos conectar/,
    ],
  ])('avisa %s y conserva lo escrito', async (_case, fail, notice) => {
    fail();
    const { send, fill } = await setup();

    await fill();
    await send();

    expect((await screen.findByRole('alert')).textContent).toMatch(notice);
    expect(field('Tu mensaje')).toHaveProperty('value', valid.message);
  });
});
