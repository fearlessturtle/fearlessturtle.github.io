package com.google.gson;

import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Set;

public final class JsonObject extends JsonElement {
    private final Map<String, JsonElement> members = new LinkedHashMap<>();

    public void add(String name, JsonElement value) { members.put(name, value == null ? JsonValue.of(null) : value); }
    public void addProperty(String name, String value) { members.put(name, JsonValue.of(value)); }
    public void addProperty(String name, Number value) { members.put(name, JsonValue.of(value)); }
    public void addProperty(String name, Boolean value) { members.put(name, JsonValue.of(value)); }
    public boolean has(String name) { return members.containsKey(name); }
    public JsonElement get(String name) { return members.get(name); }
    public JsonArray getAsJsonArray(String name) { return (JsonArray) members.get(name); }
    public JsonObject getAsJsonObject(String name) { return (JsonObject) members.get(name); }
    public Set<Map.Entry<String, JsonElement>> entrySet() { return members.entrySet(); }

    @Override
    void write(StringBuilder out) {
        out.append('{');
        boolean first = true;
        for (Map.Entry<String, JsonElement> member : members.entrySet()) {
            if (!first) {
                out.append(',');
            }
            first = false;
            quote(member.getKey(), out);
            out.append(':');
            member.getValue().write(out);
        }
        out.append('}');
    }
}
