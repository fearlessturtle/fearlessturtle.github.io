package web;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.sportsmanager.core.AbstractMatch;
import com.sportsmanager.core.Coach;
import com.sportsmanager.core.Match;
import com.sportsmanager.core.Player;
import com.sportsmanager.core.ProceduralNameSource;
import com.sportsmanager.core.ProceduralNameSource.NameBank;
import com.sportsmanager.core.ProceduralNameSource.NameGroup;
import com.sportsmanager.core.ProceduralNameSource.TeamNameBank;
import com.sportsmanager.core.SaveGameManager;
import com.sportsmanager.core.Sport;
import com.sportsmanager.core.SportFactory;
import com.sportsmanager.core.Team;
import com.sportsmanager.core.TeamStanding;
import com.sportsmanager.sports.basketball.BasketballFactory;
import com.sportsmanager.sports.football.FootballFactory;
import org.teavm.jso.JSExport;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/** What the page can ask of the game. The rules are in com.sportsmanager and are the ones of the desktop app. */
public final class Bridge {
    private static final Map<String, SportFactory> FACTORIES = new LinkedHashMap<>();
    private static Sport sport;

    private Bridge() {
    }

    public static void main(String[] args) {
        for (SportFactory factory : List.of(new BasketballFactory(), new FootballFactory())) {
            factory.getSupportedSports().forEach((name) -> FACTORIES.put(name, factory));
        }
    }

    @JSExport
    public static void names(String people, String teams) {
        JsonObject p = JsonParser.parseString(people).getAsJsonObject();
        NameBank bank = new NameBank();
        bank.male = group(p.getAsJsonObject("male"));
        bank.female = group(p.getAsJsonObject("female"));
        ProceduralNameSource.LISTS.put(NameBank.class, bank);
        JsonObject t = JsonParser.parseString(teams).getAsJsonObject();
        TeamNameBank clubs = new TeamNameBank();
        clubs.football = list(t, "football");
        clubs.basketball = list(t, "basketball");
        ProceduralNameSource.LISTS.put(TeamNameBank.class, clubs);
    }

    private static NameGroup group(JsonObject from) {
        NameGroup group = new NameGroup();
        group.first = list(from, "first");
        group.last = list(from, "last");
        return group;
    }

    private static List<String> list(JsonObject from, String name) {
        if (!from.has(name)) {
            return null;
        }
        List<String> all = new ArrayList<>();
        for (JsonElement item : from.getAsJsonArray(name)) {
            all.add(item.getAsString());
        }
        return all;
    }

    @JSExport
    public static void start(String sportName) {
        sport = FACTORIES.get(sportName).createSport();
        sport.generateLeague();
    }

    @JSExport
    public static void newSeason() {
        sport.getLeague().resetSeason();
        sport.getLeague().generateFixture();
        sport.setCurrentWeek(0);
    }

    private static Team team(String name) {
        for (Team team : sport.getTeams()) {
            if (team.getName().equals(name)) {
                return team;
            }
        }
        return sport.getTeams().get(0);
    }

    // the same order as in the desktop app: the next game of this team, then any game left
    private static Match next(Team team) {
        List<Match> fixtures = sport.getLeague().getFixtures();
        for (Match match : fixtures) {
            if (!match.isCompleted() && (match.getHomeTeam().equals(team) || match.getAwayTeam().equals(team))) {
                return match;
            }
        }
        for (Match match : fixtures) {
            if (!match.isCompleted()) {
                return match;
            }
        }
        return null;
    }

    private static JsonObject badge(Team team) {
        JsonObject out = new JsonObject();
        out.addProperty("name", team.getName());
        out.addProperty("crest", team.getCrest());
        out.addProperty("color", team.getAccentColor());
        return out;
    }

    @JSExport
    public static String league(String teamName) {
        JsonObject out = new JsonObject();
        out.addProperty("sport", sport.getSportName());
        out.addProperty("week", sport.getCurrentWeek());
        out.addProperty("over", sport.isSeasonOver());
        JsonArray teams = new JsonArray();
        sport.getTeams().forEach((team) -> teams.add(badge(team)));
        out.add("teams", teams);
        JsonArray table = new JsonArray();
        for (TeamStanding s : sport.getLeagueTable()) {
            JsonObject row = badge(s.getTeam());
            row.addProperty("played", s.getWins() + s.getDraws() + s.getLosses());
            row.addProperty("wins", s.getWins());
            row.addProperty("draws", s.getDraws());
            row.addProperty("losses", s.getLosses());
            row.addProperty("points", s.getPoints(2, 1));
            row.addProperty("difference", s.getGoalDifference());
            table.add(row);
        }
        out.add("table", table);
        Team mine = team(teamName);
        out.add("mine", badge(mine));
        Match match = next(mine);
        if (match != null) {
            JsonObject fixture = new JsonObject();
            fixture.add("home", badge(match.getHomeTeam()));
            fixture.add("away", badge(match.getAwayTeam()));
            out.add("next", fixture);
        }
        return out.toString();
    }

    @JSExport
    public static String squad(String teamName) {
        Team team = team(teamName);
        JsonObject out = badge(team);
        JsonArray players = new JsonArray();
        for (Player p : team.getPlayers()) {
            JsonObject row = new JsonObject();
            row.addProperty("name", p.getName());
            row.addProperty("position", p.getPosition());
            row.addProperty("rating", p.getOverallRating());
            row.addProperty("stamina", p.getStamina());
            row.addProperty("available", p.isAvailable());
            row.addProperty("injured", p.isInjured());
            row.addProperty("games", p.getInjuryGamesLeft());
            players.add(row);
        }
        out.add("players", players);
        JsonArray coaches = new JsonArray();
        for (Coach c : team.getCoaches()) {
            JsonObject row = new JsonObject();
            row.addProperty("name", c.getName());
            row.addProperty("speciality", c.getSpeciality());
            row.addProperty("experience", c.getExperience());
            row.addProperty("bonus", c.getTrainingBonus());
            coaches.add(row);
        }
        out.add("coaches", coaches);
        return out.toString();
    }

    /** Trains the players that are fit, with the chosen coach or alone (-1). Returns how many. */
    @JSExport
    public static int train(String teamName, int coach, int[] players) {
        Team team = team(teamName);
        Coach with = coach < 0 ? null : team.getCoaches().get(coach);
        int trained = 0;
        for (int index : players) {
            Player player = team.getPlayers().get(index);
            if (player.isAvailable()) {
                player.train(with);
                trained++;
            }
        }
        return trained;
    }

    @JSExport
    public static String play(String teamName) {
        Match match = next(team(teamName));
        JsonArray events = new JsonArray();
        ((AbstractMatch) match).addObserver((event) -> {
            JsonObject row = new JsonObject();
            row.addProperty("type", event.getType().name());
            row.addProperty("minute", event.getMinute());
            row.addProperty("player", event.getPlayer());
            row.addProperty("team", event.getTeam());
            row.addProperty("text", event.getDescription());
            row.addProperty("home", match.getHomeScore());
            row.addProperty("away", match.getAwayScore());
            events.add(row);
        });
        sport.playMatch(match);
        JsonObject out = new JsonObject();
        out.add("home", badge(match.getHomeTeam()));
        out.add("away", badge(match.getAwayTeam()));
        out.addProperty("homeScore", match.getHomeScore());
        out.addProperty("awayScore", match.getAwayScore());
        out.add("events", events);
        return out.toString();
    }

    /** The files that "Save Game" writes, as one text. */
    @JSExport
    public static String save(String teamName) throws Exception {
        Files.ALL.clear();
        new SaveGameManager().saveGame(sport, sport.getSportName(), teamName, "saves");
        JsonObject out = new JsonObject();
        Files.ALL.forEach((path, text) -> out.addProperty(path.substring(path.indexOf('/', 6) + 1), text));
        return out.toString();
    }

    /** Opens saved files and returns the managed club. */
    @JSExport
    public static String load(String text) throws Exception {
        Files.ALL.clear();
        JsonParser.parseString(text).getAsJsonObject().entrySet().forEach((file) -> Files.ALL.put("saves/game/" + file.getKey(), file.getValue().getAsString()));
        SaveGameManager manager = new SaveGameManager();
        SportFactory factory = FACTORIES.get(manager.readSportType("saves/game"));
        if (factory == null) {
            throw new IllegalArgumentException("No matching sport");
        }
        sport = manager.loadGame(factory, "saves/game");
        String team = manager.readManagedTeamName("saves/game");
        return team == null ? sport.getTeams().get(0).getName() : team;
    }
}
