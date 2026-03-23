def generate_insight(counts):
    total = sum(counts.values())
    if total == 0:
        return "No responses yet."

    percentages = {k: (v / total) * 100 for k, v in counts.items()}
    max_signal = max(percentages, key=percentages.get)

    if max_signal == "lost":
        return f"{int(percentages[max_signal])}% students seem lost — revisit key concept."
    elif max_signal == "fast":
        return f"{int(percentages[max_signal])}% feel it's too fast — slow down."
    elif max_signal == "boring":
        return f"{int(percentages[max_signal])}% feel bored — add interaction."
    else:
        return f"{int(percentages[max_signal])}% understand well — continue."