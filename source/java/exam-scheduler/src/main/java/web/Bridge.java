package web;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import org.example.se302.model.Classroom;
import org.example.se302.model.Course;
import org.example.se302.model.ExamAssignment;
import org.example.se302.model.ImportResult;
import org.example.se302.model.ScheduleConfiguration;
import org.example.se302.model.ScheduleConfiguration.OptimizationStrategy;
import org.example.se302.model.ScheduleState;
import org.example.se302.model.Student;
import org.example.se302.model.TimeSlot;
import org.example.se302.service.ConstraintValidationService;
import org.example.se302.service.DataImportService;
import org.example.se302.service.DataManager;
import org.example.se302.service.ScheduleGeneratorService;
import org.teavm.jso.JSExport;

import java.time.LocalDate;
import java.time.LocalTime;

/** What the page can ask of the scheduler. The rules are in org.example.se302 and are the ones of the desktop app. */
public final class Bridge {
    private static final DataManager DATA = DataManager.getInstance();
    private static ScheduleState schedule;

    private Bridge() {
    }

    public static void main(String[] args) {
    }

    /** Takes the text of the four files. */
    @JSExport
    public static String importAll(String students, String courses, String classrooms, String enrollments) {
        clear();
        DataImportService service = new DataImportService();
        JsonArray results = new JsonArray();
        results.add(result(service.importStudents(students)));
        results.add(result(service.importCourses(courses)));
        results.add(result(service.importClassrooms(classrooms)));
        results.add(result(service.importEnrollments(enrollments))); // needs the students and the courses
        return results.toString();
    }

    private static JsonObject result(ImportResult from) {
        JsonObject to = new JsonObject();
        to.addProperty("ok", from.isSuccess());
        to.addProperty("count", from.getRecordCount());
        to.addProperty("message", from.getFormattedMessage());
        return to;
    }

    @JSExport
    public static void clear() {
        DATA.clearAll();
        DATA.setActiveConfiguration(null);
        schedule = null;
    }

    @JSExport
    public static String data() {
        JsonObject all = new JsonObject();
        JsonArray students = new JsonArray();
        for (Student student : DATA.getStudents()) {
            JsonObject row = new JsonObject();
            row.addProperty("id", student.getStudentId());
            row.add("courses", list(student.getEnrolledCourses()));
            students.add(row);
        }
        all.add("students", students);
        JsonArray courses = new JsonArray();
        for (Course course : DATA.getCourses()) {
            JsonObject row = new JsonObject();
            row.addProperty("code", course.getCourseCode());
            row.add("students", list(course.getEnrolledStudents()));
            row.addProperty("scheduled", course.isScheduled());
            row.addProperty("day", course.getExamDay());
            row.addProperty("slot", course.getExamTimeSlot());
            row.addProperty("room", course.getAssignedClassroom() == null ? "" : course.getAssignedClassroom());
            courses.add(row);
        }
        all.add("courses", courses);
        JsonArray rooms = new JsonArray();
        for (Classroom room : DATA.getClassrooms()) {
            JsonObject row = new JsonObject();
            row.addProperty("id", room.getClassroomId());
            row.addProperty("capacity", room.getCapacity());
            rooms.add(row);
        }
        all.add("rooms", rooms);
        ScheduleConfiguration config = DATA.getActiveConfiguration();
        JsonArray dates = new JsonArray();
        JsonArray times = new JsonArray();
        if (config != null) {
            for (int day = 0; day < config.getNumDays(); day++) {
                dates.add(config.getStartDate().plusDays(day).toString());
            }
            for (int slot = 0; slot < config.getSlotsPerDay(); slot++) {
                TimeSlot time = config.getTimeSlot(0, slot);
                JsonObject row = new JsonObject();
                row.addProperty("start", time.getStartTime().toString());
                row.addProperty("end", time.getEndTime().toString());
                times.add(row);
            }
        }
        all.add("dates", dates);
        all.add("times", times);
        return all.toString();
    }

    private static JsonArray list(Iterable<String> from) {
        JsonArray to = new JsonArray();
        for (String text : from) {
            to.add(text);
        }
        return to;
    }

    /** An empty answer means that the schedule is ready; otherwise the answer says why there is none. */
    @JSExport
    public static String generate(int days, int slots, String startDate, int minutes, String startTime, String strategy,
            boolean backToBack, boolean again) {
        ScheduleConfiguration config = new ScheduleConfiguration();
        config.setNumDays(days);
        config.setSlotsPerDay(slots);
        config.setStartDate(LocalDate.parse(startDate));
        config.setSlotDurationMinutes(minutes);
        config.setDayStartTime(LocalTime.parse(startTime));
        config.setOptimizationStrategy(OptimizationStrategy.valueOf(strategy));
        config.setAllowBackToBackExams(backToBack);
        ScheduleGeneratorService generator = new ScheduleGeneratorService();
        if (again) {
            generator.enableRandomization();
        }
        ScheduleGeneratorService.ScheduleResult result = generator.generateSchedule(config);
        if (!result.isSuccess()) {
            return result.getMessage();
        }
        schedule = result.getScheduleState();
        DATA.setActiveConfiguration(config);
        for (Course course : DATA.getCourses()) {
            course.setExamSchedule(-1, -1, null);
        }
        for (ExamAssignment exam : schedule.getAssignments().values()) {
            Course course = DATA.getCourse(exam.getCourseCode());
            if (exam.isAssigned() && course != null) {
                course.setExamSchedule(exam.getDay(), exam.getTimeSlotIndex(), exam.getClassroomId());
            }
        }
        return "";
    }

    /** An empty answer means that the exam can move there; otherwise the answer lists the violations. */
    @JSExport
    public static String check(String course, int day, int slot, String room) {
        ConstraintValidationService.ValidationResult result =
                new ConstraintValidationService().validateAssignment(course, day, slot, room, schedule);
        return result.isValid() ? "" : result.getFormattedMessage();
    }

    @JSExport
    public static boolean move(String course, int day, int slot, String room) {
        if (schedule == null || !schedule.updateAssignment(course, day, slot, room)) {
            return false;
        }
        DATA.getCourse(course).setExamSchedule(day, slot, room);
        return true;
    }
}
