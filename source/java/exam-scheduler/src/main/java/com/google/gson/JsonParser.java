package com.google.gson;

public final class JsonParser {
    private final String text;
    private int at;

    private JsonParser(String text) { this.text = text; }

    public static JsonElement parseString(String text) {
        JsonParser parser = new JsonParser(text);
        JsonElement value = parser.value();
        parser.space();
        if (parser.at < text.length()) {
            throw parser.wrong();
        }
        return value;
    }

    private IllegalArgumentException wrong() { return new IllegalArgumentException("This is not a save file (character " + at + ")"); }

    private void space() {
        while (at < text.length() && text.charAt(at) <= ' ') {
            at++;
        }
    }

    private char next() {
        space();
        if (at >= text.length()) {
            throw wrong();
        }
        return text.charAt(at);
    }

    private boolean take(char c) {
        if (next() != c) {
            return false;
        }
        at++;
        return true;
    }

    private void need(char c) {
        if (!take(c)) {
            throw wrong();
        }
    }

    private JsonElement value() {
        char c = next();
        if (c == '{') {
            at++;
            JsonObject object = new JsonObject();
            if (take('}')) {
                return object;
            }
            do {
                next();
                String name = string();
                need(':');
                object.add(name, value());
            } while (take(','));
            need('}');
            return object;
        }
        if (c == '[') {
            at++;
            JsonArray array = new JsonArray();
            if (take(']')) {
                return array;
            }
            do {
                array.add(value());
            } while (take(','));
            need(']');
            return array;
        }
        if (c == '"') {
            return new JsonValue(string(), true);
        }
        int from = at;
        while (at < text.length() && "+-.eE0123456789truefalsn".indexOf(text.charAt(at)) >= 0) {
            at++;
        }
        String word = text.substring(from, at);
        if (word.isEmpty()) {
            throw wrong();
        }
        return new JsonValue(word.equals("null") ? null : word, false);
    }

    private String string() {
        if (text.charAt(at) != '"') {
            throw wrong();
        }
        StringBuilder out = new StringBuilder();
        for (at++; at < text.length(); at++) {
            char c = text.charAt(at);
            if (c == '"') {
                at++;
                return out.toString();
            }
            if (c != '\\') {
                out.append(c);
                continue;
            }
            c = text.charAt(++at);
            switch (c) {
                case 'n' -> out.append('\n');
                case 't' -> out.append('\t');
                case 'r' -> out.append('\r');
                case 'b' -> out.append('\b');
                case 'f' -> out.append('\f');
                case 'u' -> {
                    out.append((char) Integer.parseInt(text.substring(at + 1, at + 5), 16));
                    at += 4;
                }
                default -> out.append(c);
            }
        }
        throw wrong();
    }
}
