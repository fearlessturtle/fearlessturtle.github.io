package com.google.gson;

import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

public final class JsonArray extends JsonElement implements Iterable<JsonElement> {
    private final List<JsonElement> items = new ArrayList<>();

    public void add(JsonElement item) { items.add(item == null ? JsonValue.of(null) : item); }
    public void add(String item) { items.add(JsonValue.of(item)); }
    public void add(Number item) { items.add(JsonValue.of(item)); }
    public int size() { return items.size(); }
    @Override public Iterator<JsonElement> iterator() { return items.iterator(); }

    @Override
    void write(StringBuilder out) {
        out.append('[');
        for (int i = 0; i < items.size(); i++) {
            if (i > 0) {
                out.append(',');
            }
            items.get(i).write(out);
        }
        out.append(']');
    }
}
