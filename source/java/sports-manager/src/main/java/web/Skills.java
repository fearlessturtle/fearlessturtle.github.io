package web;

import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.sportsmanager.core.Player;
import com.sportsmanager.sports.basketball.BasketballPlayer;
import com.sportsmanager.sports.football.FootballPlayer;

import java.util.LinkedHashMap;
import java.util.Map;
import java.util.function.IntConsumer;
import java.util.function.IntSupplier;

/** The numbers of a player by name. SaveGameManager finds them by reflection, which a browser build does not have. */
public final class Skills {
    private record Skill(IntSupplier get, IntConsumer set) {
    }

    private Skills() {
    }

    private static Map<String, Skill> of(Object player) {
        Map<String, Skill> skills = new LinkedHashMap<>();
        if (player instanceof FootballPlayer p) {
            skills.put("shooting", new Skill(p::getShooting, p::setShooting));
            skills.put("passing", new Skill(p::getPassing, p::setPassing));
            skills.put("dribbling", new Skill(p::getDribbling, p::setDribbling));
            skills.put("tackling", new Skill(p::getTackling, p::setTackling));
            skills.put("goalkeeping", new Skill(p::getGoalkeeping, p::setGoalkeeping));
            skills.put("pace", new Skill(p::getPace, p::setPace));
        }
        if (player instanceof BasketballPlayer p) {
            skills.put("shooting", new Skill(p::getShooting, p::setShooting));
            skills.put("passing", new Skill(p::getPassing, p::setPassing));
            skills.put("dribbling", new Skill(p::getDribbling, p::setDribbling));
            skills.put("defense", new Skill(p::getDefense, p::setDefense));
            skills.put("rebounding", new Skill(p::getRebounding, p::setRebounding));
            skills.put("speed", new Skill(p::getSpeed, p::setSpeed));
        }
        return skills;
    }

    public static void write(Player player, JsonObject to) {
        of(player).forEach((name, skill) -> to.addProperty(name, skill.get().getAsInt()));
    }

    public static void set(Object player, String name, JsonElement value) {
        Skill skill = of(player).get(name);
        if (skill != null && value.isJsonPrimitive()) {
            skill.set().accept(value.getAsInt());
        }
    }
}
