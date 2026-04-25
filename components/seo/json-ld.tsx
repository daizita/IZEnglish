"use client"

type JsonLdSchema = Record<string, unknown> | Record<string, unknown>[]

interface JsonLdProps {
  schema?: JsonLdSchema | null
}

function isEmptySchema(schema: JsonLdSchema): boolean {
  if (Array.isArray(schema)) return schema.length === 0
  return Object.keys(schema).length === 0
}

function JsonLd({ schema }: JsonLdProps) {
  if (schema === undefined || schema === null) return null
  if (isEmptySchema(schema)) return null

  const json = JSON.stringify(schema)
  if (typeof json !== "string") return null

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  )
}

export default JsonLd
export { JsonLd }
