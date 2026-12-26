package web;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Stream;

/** A folder in memory. The page keeps it in the browser or offers it as one file. */
public final class Files {
    public static final Map<String, String> ALL = new TreeMap<>();

    public record Path(String name) {
        public Path resolve(String more) { return new Path(name + "/" + more); }
        @Override public String toString() { return name; }
    }

    private Files() {
    }

    public static Path path(String... parts) { return new Path(String.join("/", parts)); }
    public static void createDirectories(Path path) { }
    public static void writeString(Path path, String text) { ALL.put(path.name(), text); }

    public static String readString(Path path) throws IOException {
        String text = ALL.get(path.name());
        if (text == null) {
            throw new IOException("Missing " + path);
        }
        return text;
    }

    public static boolean exists(Path path) { return ALL.containsKey(path.name()) || ALL.keySet().stream().anyMatch((name) -> name.startsWith(path.name() + "/")); }

    public static Stream<Path> list(Path path) {
        return List.copyOf(ALL.keySet()).stream().filter((name) -> name.startsWith(path.name() + "/")).map(Path::new);
    }
}
