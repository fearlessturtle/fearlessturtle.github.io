package com.google.gson;

/** A text, a number, true, false or null. */
final class JsonValue extends JsonElement {
    private final String text;
    private final boolean quoted;

    JsonValue(String text, boolean quoted) { this.text = text; this.quoted = quoted; }

    static JsonValue of(Object value) { return value == null ? new JsonValue(null, false) : new JsonValue(String.valueOf(value), value instanceof String); }

    @Override public boolean isJsonNull() { return text == null; }
    @Override public boolean isJsonPrimitive() { return text != null; }
    @Override public String getAsString() { return text; }

    @Override
    void write(StringBuilder out) {
        if (quoted) {
            quote(text, out);
        } else {
            out.append(text == null ? "null" : text);
        }
    }
}
