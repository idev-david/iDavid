import json
from http.server import BaseHTTPRequestHandler
from urllib.parse import parse_qs, urlparse

TERMS = {
    "term2": {
        "label": "2nd Term · 2025/2026",
        "rank": 4,
        "classSize": 42,
        "subjects": [
            {"code": "ECO201", "name": "Economics", "ca1": 18, "ca2": 17, "exam": 52, "teacher": "Mr. Okafor", "remark": "Strong analytical work"},
            {"code": "ENG201", "name": "English Language", "ca1": 16, "ca2": 17, "exam": 48, "teacher": "Mrs. Bello", "remark": "Clear essay structure"},
            {"code": "LIT201", "name": "Literature in English", "ca1": 14, "ca2": 15, "exam": 42, "teacher": "Mr. Mensah", "remark": "Review poetry analysis"},
            {"code": "GOV201", "name": "Government", "ca1": 17, "ca2": 16, "exam": 49, "teacher": "Dr. Nwosu", "remark": "Consistent lab scores"},
            {"code": "ART201", "name": "Visual Arts", "ca1": 18, "ca2": 18, "exam": 53, "teacher": "Ms. Adeyemi", "remark": "Top 5 in class"},
            {"code": "CRS201", "name": "Christian Religious Studies", "ca1": 19, "ca2": 20, "exam": 56, "teacher": "Mr. Balogun", "remark": "Outstanding coding project"},
            {"code": "HIS201", "name": "History", "ca1": 13, "ca2": 14, "exam": 41, "teacher": "Mr. Okafor", "remark": "Practice historical source analysis"},
        ],
    },
    "term1": {
        "label": "1st Term · 2025/2026",
        "rank": 6,
        "classSize": 42,
        "subjects": [
            {"code": "ECO201", "name": "Economics", "ca1": 17, "ca2": 16, "exam": 49, "teacher": "Mr. Okafor", "remark": "Solid foundation"},
            {"code": "ENG201", "name": "English Language", "ca1": 15, "ca2": 16, "exam": 46, "teacher": "Mrs. Bello", "remark": "Good comprehension"},
            {"code": "LIT201", "name": "Literature in English", "ca1": 14, "ca2": 13, "exam": 40, "teacher": "Mr. Mensah", "remark": "Needs kinematics practice"},
            {"code": "GOV201", "name": "Government", "ca1": 16, "ca2": 15, "exam": 47, "teacher": "Dr. Nwosu", "remark": "Good stoichiometry"},
            {"code": "ART201", "name": "Visual Arts", "ca1": 17, "ca2": 17, "exam": 50, "teacher": "Ms. Adeyemi", "remark": "Very attentive"},
            {"code": "CRS201", "name": "Christian Religious Studies", "ca1": 18, "ca2": 19, "exam": 54, "teacher": "Mr. Balogun", "remark": "Excellent logic"},
            {"code": "HIS201", "name": "History", "ca1": 12, "ca2": 13, "exam": 39, "teacher": "Mr. Okafor", "remark": "More drills needed"},
        ],
    },
}


def grade_for(score: int):
    if score >= 85:
        return "A1", 4.0
    if score >= 75:
        return "B2", 3.6
    if score >= 70:
        return "B3", 3.2
    if score >= 65:
        return "C4", 2.8
    if score >= 60:
        return "C5", 2.4
    if score >= 50:
        return "C6", 2.0
    return "D7", 1.5


def build_advisor(subjects: list, boost_points: int = 8):
    enriched = []
    for s in subjects:
        total = s["ca1"] + s["ca2"] + s["exam"]
        g, gp = grade_for(total)
        enriched.append({**s, "total": total, "grade": g, "gpa": gp})

    avg = round(sum(s["total"] for s in enriched) / len(enriched), 1)
    gpa = round(sum(s["gpa"] for s in enriched) / len(enriched), 2)
    sorted_asc = sorted(enriched, key=lambda x: x["total"])
    focus = sorted_asc[:2]
    simulated_avg = round(
        (sum(s["total"] for s in enriched) + boost_points * len(focus)) / len(enriched), 1
    )

    plan = [
        {
            "day": "Mon & Wed · 4:00 PM",
            "subject": focus[0]["name"],
            "goal": f"Raise {focus[0]['total']}% → {min(95, focus[0]['total'] + boost_points)}% via past-paper drills",
        },
        {
            "day": "Tue & Thu · 4:30 PM",
            "subject": focus[1]["name"],
            "goal": f"Targeted concept review ({focus[1]['remark']})",
        },
        {
            "day": "Friday · 3:30 PM",
            "subject": "Weekly Timed Mock",
            "goal": "45-min mixed quiz to lock in +4% term average gain",
        },
    ]
    return {
        "subjects": enriched,
        "average": avg,
        "gpa": gpa,
        "focusSubjects": [f["name"] for f in focus],
        "simulatedAverage": simulated_avg,
        "studyPlan": plan,
    }


class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        parsed = urlparse(self.path)
        params = parse_qs(parsed.query)
        term_key = params.get("term", ["term2"])[0]
        boost = max(0, min(20, int(params.get("boost", ["8"])[0] or 8)))
        term = TERMS.get(term_key, TERMS["term2"])
        analysis = build_advisor(term["subjects"], boost)

        payload = {
            "engine": "python-classbridge",
            "term": term_key,
            "termLabel": term["label"],
            "rank": term["rank"],
            "classSize": term["classSize"],
            **analysis,
        }
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Cache-Control", "s-maxage=60")
        self.end_headers()
        self.wfile.write(json.dumps(payload).encode("utf-8"))
