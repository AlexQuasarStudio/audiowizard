import { NextResponse } from 'next/server'

export type ContactErrorCode =
  | 'invalid_payload'
  | 'validation_failed'
  | 'not_configured'
  | 'delivery_failed'

export type ContactResponse =
  | { ok: true }
  | { ok: false; code: ContactErrorCode; message: string; fields?: Record<string, string> }

type ContactPayload = {
  name: string
  phone: string
  email: string
  topic: string
  message: string
  consent: boolean
}

const MAX_LENGTHS: Record<keyof Omit<ContactPayload, 'consent'>, number> = {
  name: 100,
  phone: 30,
  email: 254,
  topic: 150,
  message: 5000,
}

const DELIVERY_TIMEOUT_MS = 10_000

function asString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function parsePayload(body: unknown): ContactPayload | null {
  if (typeof body !== 'object' || body === null) return null
  const raw = body as Record<string, unknown>
  return {
    name: asString(raw.name),
    phone: asString(raw.phone),
    email: asString(raw.email),
    topic: asString(raw.topic),
    message: asString(raw.message),
    consent: raw.consent === true,
  }
}

function validate(payload: ContactPayload): Record<string, string> {
  const fields: Record<string, string> = {}

  if (payload.phone.length === 0) {
    fields.phone = 'Укажите телефон для связи.'
  } else if (payload.phone.replace(/\D/g, '').length < 10) {
    fields.phone = 'Телефон указан некорректно.'
  }

  if (payload.email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
    fields.email = 'E-mail указан некорректно.'
  }

  if (!payload.consent) {
    fields.consent = 'Требуется согласие на обработку персональных данных.'
  }

  for (const [key, limit] of Object.entries(MAX_LENGTHS)) {
    const value = payload[key as keyof typeof MAX_LENGTHS]
    if (value.length > limit) {
      fields[key] = `Максимальная длина — ${limit} символов.`
    }
  }

  return fields
}

async function deliver(endpoint: string, payload: ContactPayload): Promise<void> {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, receivedAt: new Date().toISOString() }),
    signal: AbortSignal.timeout(DELIVERY_TIMEOUT_MS),
  })

  if (!response.ok) {
    throw new Error(`Lead endpoint responded with ${response.status} ${response.statusText}`)
  }
}

export async function POST(request: Request): Promise<NextResponse<ContactResponse>> {
  let payload: ContactPayload | null = null

  try {
    payload = parsePayload(await request.json())
  } catch (error) {
    console.error('[contact] failed to parse request body', error)
    return NextResponse.json(
      { ok: false, code: 'invalid_payload', message: 'Не удалось прочитать данные формы.' },
      { status: 400 },
    )
  }

  if (!payload) {
    return NextResponse.json(
      { ok: false, code: 'invalid_payload', message: 'Не удалось прочитать данные формы.' },
      { status: 400 },
    )
  }

  const fields = validate(payload)
  if (Object.keys(fields).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        code: 'validation_failed',
        message: 'Проверьте заполнение формы.',
        fields,
      },
      { status: 400 },
    )
  }

  const endpoint = process.env.CONTACT_WEBHOOK_URL
  if (!endpoint) {
    // Fail loudly instead of pretending the lead was delivered.
    console.error('[contact] CONTACT_WEBHOOK_URL is not configured; lead was not delivered')
    return NextResponse.json(
      {
        ok: false,
        code: 'not_configured',
        message: 'Отправка заявок временно недоступна. Позвоните нам: 8 800 555-35-35.',
      },
      { status: 503 },
    )
  }

  try {
    await deliver(endpoint, payload)
  } catch (error) {
    console.error('[contact] failed to deliver lead', error)
    return NextResponse.json(
      {
        ok: false,
        code: 'delivery_failed',
        message: 'Не удалось отправить заявку. Попробуйте ещё раз или позвоните: 8 800 555-35-35.',
      },
      { status: 502 },
    )
  }

  return NextResponse.json({ ok: true })
}
