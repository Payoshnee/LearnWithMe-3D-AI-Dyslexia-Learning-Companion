
# LearnWithMe - Structured Learning System

CAT_LESSON = {
    "word": "CAT",
    "steps": [
        {
            "id": "recognize",
            "instruction": "Look at the word CAT. Can you find the letter C?",
        },
        {
            "id": "sound_c",
            "instruction": "The letter C makes the /k/ sound in CAT. Let's practice!",
        },
        {
            "id": "blend",
            "instruction": "Let's blend the sounds: /k/ /a/ /t/. CAT!",
        },
        {
            "id": "read",
            "instruction": "Now try reading the whole word CAT.",
        },
        {
            "id": "complete",
            "instruction": "Great effort! You finished the CAT lesson!",
        },
    ],
}


def get_lesson_step(step_index: int):
    steps = CAT_LESSON["steps"]

    if step_index < 0 or step_index >= len(steps):
        return None

    return steps[step_index]


# A deterministic state machine keeps a completed prompt from being asked again.
# Chat history is intentionally not used for lesson progression.
BEGINNER_LESSONS = {
    "cat": [("find C", {"c", "see"}), ("say /k/", {"k", "kuh"}), ("blend CAT", {"cat"})],
    "sun": [("find S", {"s", "ess"}), ("say /s/", {"s", "sss"}), ("blend SUN", {"sun"})],
}


def advance_lesson(lesson_id: str, step: int, response: str) -> dict:
    """Validate a single step and return the next prompt without an LLM."""
    steps = BEGINNER_LESSONS.get(lesson_id, BEGINNER_LESSONS["cat"])
    response = "".join(char for char in response.lower() if char.isalpha() or char == "/")
    if step >= len(steps):
        return {"complete": True, "step": len(steps), "message": "You finished this lesson. Great effort!"}
    if response in {"help", "hint"}:
        return {"complete": False, "step": step, "correct": False, "message": f"Hint: {steps[step][0]}. Take your time."}
    if response not in {"skip", "next"} and not any(answer in response for answer in steps[step][1]):
        return {"complete": False, "step": step, "correct": False, "message": "That is okay. Try again, ask for a hint, or skip."}
    next_step = step + 1
    if next_step >= len(steps):
        return {"complete": True, "step": next_step, "correct": True, "message": "You finished this lesson. Great effort!"}
    return {"complete": False, "step": next_step, "correct": True, "message": f"Great! Next, {steps[next_step][0]}."}
