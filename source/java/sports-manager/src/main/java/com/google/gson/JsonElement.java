package com.google.gson;

/** The part of Gson that the save files need, written for the browser. */
public abstract class JsonElement {
    public boolean isJsonNull() { return false; }
    public boolean isJsonPrimitive() { return false; }
    public boolean isJsonArray() { return this instanceof JsonArray; }
    public boolean isJsonObject() { return this instanceof JsonObject; }
    public JsonObject getAsJsonObject() { return (JsonObject) this; }
    public JsonArray getAsJsonArray() { return (JsonArray) this; }
    public String getAsString() { throw new IllegalStateException("Not a value"); }
    public int getAsInt() { return (int) getAsDouble(); }
    public long getAsLong() { return Long.parseLong(getAsString()); }
    public double getAsDouble() { return Double.parseDouble(getAsString()); }
    public boolean getAsBoolean() { return Boolean.parseBoolean(getAsString()); }

    abstract void write(StringBuilder out);

    @Override
    public String toString() {
        StringBuilder out = new StringBuilder();
        write(out);
        return out.toString();
    }

    static void quote(String text, StringBuilder out) {
        out.append('"');
        for (int i = 0; i < text.length(); i++) {
            char c = text.charAt(i);
            switch (c) {
                case '"' -> out.append("\\\"");
                case '\\' -> out.append("\\\\");
                case '\n' -> out.append("\\n");
                case '\r' -> out.append("\\r");
                case '\t' -> out.append("\\t");
                default -> {
                    if (c < 32) {
                        out.append("\\u00").append(Character.forDigit(c >> 4, 16)).append(Character.forDigit(c & 15, 16));
                    } else {
                        out.append(c);
                    }
                }
            }
        }
        out.append('"');
    }
}
